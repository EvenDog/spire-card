import { LitElement, css, html, svg, nothing } from "lit";
import type { HomeAssistant, HassEntity } from "./types";

type Mode = "Clock" | "Timer";
type Power = "on" | "off";
interface Job {
  key: string;
  due: number;
  power: Power;
  clock?: string;
  daily: boolean;
  minutes?: number;
}

function icon(timer: boolean) {
  return html`<svg viewBox="0 0 24 24" aria-hidden="true">
    ${timer ? svg`<path d="M9 2h6M12 2v3m6 2 2-2"/>` : nothing}
    <circle cx="12" cy="${timer ? 13.5 : 12}" r="${timer ? 8.5 : 9.5}"></circle>
    <path d="${timer ? "M12 9v5" : "M12 6v6l4 2"}"></path>
  </svg>`;
}

class SpireScheduler extends LitElement {
  static properties = {
    hass: { attribute: false }, entity: { attribute: false },
    jobs: { state: true }, mode: { state: true }, power: { state: true },
    minutes: { state: true }, busy: { state: true }, error: { state: true },
  };
  declare hass: HomeAssistant;
  declare entity: HassEntity;
  declare private jobs?: Job[];
  declare private mode?: Mode;
  declare private power: Power;
  declare private minutes: number;
  declare private busy: boolean;
  declare private error: string;
  private editing?: string;
  private clock = "06:00";
  private daily = false;
  private connection?: HomeAssistant["connection"];
  private unsubscribe?: () => void;
  private interval?: number;
  private generation = 0;

  connectedCallback() {
    super.connectedCallback();
    this.requestUpdate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.stop();
  }

  private stop() {
    this.generation++;
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    this.connection = undefined;
    clearInterval(this.interval);
  }

  protected updated() {
    if (this.isConnected && this.hass.connection !== this.connection) void this.watch();
  }

  private async watch() {
    this.stop();
    this.connection = this.hass.connection;
    const generation = this.generation;
    this.error = "";
    this.jobs = undefined;
    try {
      const dispose = await this.connection!.subscribeMessage<Job[]>((jobs) => {
        if (generation !== this.generation) return;
        this.jobs = jobs;
        clearInterval(this.interval);
        if (jobs.some(job => !job.clock)) {
          this.interval = window.setInterval(() => this.requestUpdate(), 1000);
        }
      }, { type: "spire/watch", entity: this.entity.entity_id });
      if (generation === this.generation) this.unsubscribe = dispose;
      else dispose();
    } catch {
      if (generation === this.generation) this.error = "Cannot load schedules.";
    }
  }

  private supports(power: Power) {
    return !this.entity.entity_id.startsWith("media_player.") ||
      !!(Number(this.entity.attributes.supported_features) & (power === "on" ? 128 : 256));
  }

  private open(mode: Mode, job?: Job) {
    this.editing = job?.key;
    this.mode = mode;
    this.clock = job?.clock || "06:00";
    this.daily = job?.daily || false;
    this.minutes = job?.minutes || 30;
    const preferred = mode === "Clock" ? "on" : "off";
    this.power = job?.power || (this.supports(preferred) ? preferred :
      preferred === "on" ? "off" : "on");
    this.error = "";
    this.requestUpdate();
  }

  private async change(payload: object) {
    if (this.busy) return;
    this.busy = true;
    this.error = "";
    try {
      await this.hass.callWS!({ type: "spire/change", entity: this.entity.entity_id, ...payload });
      this.mode = undefined;
    } catch (err) {
      this.error = (err as Error)?.message || "Could not update schedule.";
    } finally {
      this.busy = false;
    }
  }

  private save(event: Event) {
    event.preventDefault();
    void this.change({ key: this.editing, power: this.power,
      ...(this.mode === "Clock" ? { clock: this.clock, daily: this.daily } :
        { minutes: this.minutes }) });
  }

  private describe(job: Job) {
    const date = new Date(job.due * 1000);
    const timeZone = this.hass.config!.time_zone;
    const time = date.toLocaleTimeString([], { timeZone, hour: "numeric", minute: "2-digit" });
    if (job.clock) {
      const day = date.toLocaleDateString([], { timeZone, weekday: "short", month: "short", day: "numeric" });
      return `${time} · ${job.daily ? "Daily" : day}`;
    }
    const left = Math.max(0, Math.ceil(job.due - Date.now() / 1000));
    const parts = [Math.floor(left / 3600), Math.floor(left / 60) % 60, left % 60];
    return parts.map(v => String(v).padStart(2, "0")).join(":") + " · " + time;
  }

  private form() {
    const timer = this.mode === "Timer";
    return html`<form @submit=${this.save}>
      <div class="row"><strong>${this.editing ? "Edit" : "New"} ${this.mode?.toLowerCase()}</strong>
        <button type="button" ?disabled=${this.busy}
          @click=${() => { this.mode = undefined; this.error = ""; }}>Close</button></div>
      <div class="row">${(["on", "off"] as const).map(p => html`
        <button type="button" aria-pressed=${p === this.power} ?disabled=${!this.supports(p)}
          @click=${() => this.power = p}>Turn ${p}</button>`)}</div>
      ${timer ? html`
        <div class="row">${[5,15,30,60].map(n => html`
          <button type="button" aria-pressed=${this.minutes === n}
            @click=${() => this.minutes = n}>${n === 60 ? "1 h" : n + "m"}</button>`)}</div>
        <label>Minutes <input type="number" required min="1" max="10080"
          .value=${Number.isNaN(this.minutes) ? "" : String(this.minutes)}
          @input=${(e: Event) => this.minutes = (e.target as HTMLInputElement).valueAsNumber}></label>
      ` : html`
        <label>Time <input type="time" required .value=${this.clock}
          @input=${(e: Event) => this.clock = (e.target as HTMLInputElement).value}></label>
        <small>Next occurrence · ${this.hass.config!.time_zone}</small>
        <label>Repeat daily <input type="checkbox" .checked=${this.daily}
          @change=${(e: Event) => this.daily = (e.target as HTMLInputElement).checked}></label>`}
      <button class="save" ?disabled=${this.busy || !this.supports(this.power)}>
        ${timer ? this.editing ? "Restart timer" : "Start timer" : "Save schedule"}</button>
    </form>`;
  }

  protected render() {
    const available = this.supports("on") || this.supports("off");
    if (!available && !this.jobs?.length) return nothing;
    return html`
      ${this.jobs?.map(job => html`<div class="row job">
        <button class="entry" ?disabled=${this.busy}
          @click=${() => this.open(job.clock ? "Clock" : "Timer", job)}>
          ${icon(!job.clock)}<span>Turn ${job.power}<small>${this.describe(job)}</small></span>
        </button>
        <button ?disabled=${this.busy} @click=${() => this.change({key: job.key, cancel: true})}>Cancel</button>
      </div>`)}
      ${this.error ? html`<div role="alert">${this.error}
        ${!this.jobs ? html`<button @click=${this.watch}>Retry</button>` : nothing}</div>` : nothing}
      ${this.mode ? this.form() : this.jobs && available ? html`<div class="row">
        ${(["Clock","Timer"] as const).map(m => html`
          <button ?disabled=${this.busy} @click=${() => this.open(m)}>${icon(m === "Timer")}${m}</button>`)}
      </div>` : nothing}`;
  }

  static styles = css`
    :host {display:grid;gap:10px;font-size:14px;min-width:0;
      --tint:color-mix(in srgb,var(--primary-color) 11%,transparent)}
    .row,label,button {display:flex;align-items:center;gap:7px;justify-content:space-between}
    button,input {color:inherit;font:inherit;cursor:pointer;border:0;border-radius:11px;
      min-height:40px;background:var(--tint);padding:0 9px;min-width:0}
    input {max-width:65%;font-size:16px;accent-color:var(--primary-color)}
    button {flex:1;justify-content:center;font-weight:550}
    button:hover {filter:brightness(.92)}
    button:disabled {opacity:.45;cursor:default}
    .save,[aria-pressed=true] {background:var(--primary-color);color:var(--text-primary-color,white)}
    .job,form {border-top:1px solid var(--divider-color);padding-top:10px}
    .job button, strong + button {background:none;padding:0;flex:0 0 auto;color:var(--secondary-text-color)}
    .job .entry {flex:1;text-align:left;justify-content:start;color:inherit;gap:10px}
    small {display:block;font-size:12px;color:var(--secondary-text-color);font-variant-numeric:tabular-nums}
    svg {width:19px;height:19px;flex:none;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round}
    form {display:grid;gap:10px}
    [role=alert] {color:var(--error-color);overflow-wrap:anywhere}
  `;
}
if (!customElements.get("spire-scheduler")) {
  customElements.define("spire-scheduler", SpireScheduler);
}
