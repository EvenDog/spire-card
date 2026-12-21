import { LitElement, html, css, nothing } from "lit";
import {timerFor} from "./timer";
import {Gestures,backdrop,buzz,fade,surface,surfaceCSS} from "./experience";
import { LiveSlider } from "./live-slider";
import { cardForm, registerCard } from "./editor";
import type { HomeAssistant, SpireCardConfig } from "./types";

type Channel = "hue" | "saturation" | "kelvin" | "brightness";
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

// The six color dots before the user replaces any: a name and a hue.
const BUILT_IN:[string,number][]=[["Rose",350],["Amber",29],["Yellow",55],["Mint",150],["Blue",210],["Violet",275]];

class SpireLightTest extends LitElement {
  static properties = {
    hass: {attribute: false}, config: {state: true}, expanded: {state: true},
    white: {state: true}, error: {state: true}, busy: {state: true},
  };
  declare hass?: HomeAssistant;
  declare config?: SpireCardConfig;
  declare expanded: boolean;
  declare white?: boolean;
  declare error: string;
  declare busy: boolean;
  private actions = new Gestures(this);
  private colors = new LiveSlider(this);
  private colorChannel?: Channel;
  private favorites: number[][]=[];
  // The six color dots. Each is [hue, saturation], and starts as a built-in color.
  private presets: number[][]=BUILT_IN.map(([,h])=>[h,80]);
  private swapTimer?: ReturnType<typeof setTimeout>;
  private swapped=false;
  private hold?:number;
  private repeat?:number;
  private dimmed=false;
  private dimValue=1;
  private brightness = new LiveSlider(this);
  private draft: Partial<Record<Channel,number>> = {};

  setConfig(config: NonNullable<SpireLightTest["config"]>) {
    if (!/^light\.[a-z0-9_]+$/.test(config.entity) || config.entity === "light.all")
      throw new Error("Choose one light, such as light.desk_lamp");
    if (this.config?.entity !== config.entity) {
      this.endDim(false);
      this.draft = {};
      this.expanded = config.layout==="expanded";
      this.favorites=this.loadColors("colors",config.entity).slice(0,8);
      const presets=this.loadColors("presets",config.entity);
      this.presets=BUILT_IN.map(([,h],i)=>presets[i]??[h,80]);
      this.white = undefined;
      this.error = "";
    }
    if (this.config?.entity !== config.entity ||
        this.config.live_dimming !== config.live_dimming ||
        this.config.show_brightness !== config.show_brightness ||
        this.config.slider !== config.slider) this.brightness.cancel();
    if(this.config?.layout!==config.layout) this.expanded=config.layout==="expanded";
    this.actions.cancel();
    this.colors.cancel();
    this.config = config;
  }

  /**
   * Reads one list of colors that this browser saved for a light. "list" is
   * "colors" for the user's saved colors or "presets" for the six color dots.
   * Returns the valid [hue, saturation] pairs, or an empty list.
   */
  private loadColors(list:"colors"|"presets",entity:string):number[][]{
    try {
      const stored:unknown=JSON.parse(localStorage.getItem("spire."+list+"."+entity)??"[]");
      return Array.isArray(stored)?stored.filter(v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite)):[];
    } catch {return []}
  }

  /** Saves one list of colors in this browser, then shows the new list. */
  private saveColors(next:number[][],list:"colors"|"presets"="colors"){
    try {
      localStorage.setItem("spire."+list+"."+this.config!.entity,JSON.stringify(next));
      if(list==="presets") this.presets=next; else this.favorites=next;
      this.error="";
      this.requestUpdate();
    } catch {this.error="This browser cannot save favorites."}
  }

  /**
   * Starts a press on a color dot. If it lasts about half a second, "replace"
   * runs, and "swapped" tells the tap that follows not to apply the old color.
   */
  private pressColor(replace:()=>void){
    this.swapped=false;
    clearTimeout(this.swapTimer);
    this.swapTimer=setTimeout(()=>{this.swapped=true;buzz(this.config!);replace()},550);
  }

  /** Stops a press that slid off the dot or was interrupted, so nothing is replaced. */
  private cancelColor(){
    clearTimeout(this.swapTimer);
    this.swapped=false;
  }

  disconnectedCallback(){
    super.disconnectedCallback();
    this.endDim(false);
    this.cancelColor();
  }

  private beginDim(event:PointerEvent,start:number,send:(value:number)=>Promise<unknown>,dim:boolean){
    if(event.button!==0) return;
    this.dimmed=false;
    if(!dim) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.hold=window.setTimeout(()=>{
      this.dimmed=true;
      buzz(this.config!);
      this.dimValue=start;
      const step=()=>{
        this.dimValue=Math.max(1,this.dimValue-4);
        this.brightness.input(this.dimValue,send,this.config?.live_dimming!==false);
        if(this.dimValue===1) window.clearInterval(this.repeat);
      };
      this.repeat=window.setInterval(step,120);
      step();
    },500);
  }

  private endDim(commit:boolean,send?:(value:number)=>Promise<unknown>){
    clearTimeout(this.hold);
    clearInterval(this.repeat);
    if(this.dimmed && commit && send) void this.brightness.commit(this.dimValue,send);
    else if(this.dimmed) this.brightness.cancel();
  }

  static getConfigForm() {
    return cardForm("light");
  }

  static getStubConfig(_hass: HomeAssistant, entities: string[], fallback: string[]) {
    return {entity: [...entities, ...fallback].find(id =>
      id.startsWith("light.") && id !== "light.all") ?? "light.example"};
  }

  private async send(data: Record<string,unknown>, off=false) {
    if (!this.hass || !this.config || this.busy) return;
    const entity_id = this.config.entity;
    this.brightness.cancel();
    this.colors.cancel();
    this.busy = true;
    this.error = "";
    try {
      await this.hass.callService("light", off ? "turn_off" : "turn_on", data, {entity_id});
    } catch (e) {
      this.error = (e as Error)?.message || "The light did not respond.";
    } finally {
      this.draft = {};
      this.busy = false;
    }
  }

  protected render() {
    if (!this.hass || !this.config) return nothing;
    const lamp = this.hass.states[this.config.entity];
    if (!lamp) return html`<ha-card>Unknown light: ${this.config.entity}</ha-card>`;
    const a = lamp.attributes;
    const modes = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [];
    const color = modes.some(m => ["hs","xy","rgb","rgbw","rgbww"].includes(m));
    const temp = modes.includes("color_temp");
    const dim = color || temp || modes.includes("brightness") || modes.includes("white");
    const white = temp && (!color || (this.white ?? a.color_mode === "color_temp"));
    const on = lamp.state === "on";
    const available = on || lamp.state === "off";
    const locked = !available || !!this.busy;
    const name = this.config.name?.trim() || String(a.friendly_name || lamp.entity_id);
    const hs = Array.isArray(a.hs_color) ? a.hs_color : [32,53];
    const lo = Number(a.min_color_temp_kelvin || 2000);
    const hi = Number(a.max_color_temp_kelvin || 6500);
    const entity_id = this.config.entity;
    const setBrightness = (percent: number) => this.hass!.callService(
      "light", "turn_on", {brightness_pct: percent}, {entity_id});
    const values = {
      hue: Math.round(hs[0]), saturation: Math.round(hs[1]),
      brightness: this.brightness.value ?? clamp(Math.round(Number(a.brightness ?? 255)*100/255),1,100),
      kelvin: clamp(Number(a.color_temp_kelvin || 3000),lo,hi), ...this.draft,
    };
    const lit = on || this.brightness.value !== undefined;
    const {hue,saturation,kelvin,brightness} = values;
    const tint = (k:number) => `color-mix(in srgb,#ffae58,#cce6ff ${100*(k-lo)/Math.max(1,hi-lo)}%)`;
    const pick = (h:number,s:number) => `hsl(${h} 100% ${100-s/2}%)`;
    const showTemp = this.draft.kelvin !== undefined ||
      (this.draft.hue === undefined && this.draft.saturation === undefined && (a.color_mode === "color_temp" || !color));
    const accent = showTemp ? tint(kelvin) : pick(hue,saturation);
    const colorPayload=(key:Channel,n:number)=>key==="kelvin" ? {color_temp_kelvin:n}
      : {hs_color:[key==="hue"?n:hue,key==="saturation"?n:saturation]};
    const sendColor=(key:Channel)=>(n:number)=>this.hass!.callService("light","turn_on",colorPayload(key,n),{entity_id});
    const slider = (key:Channel,label:string,min:number,max:number,unit:string) => html`
      <label class=${key}>
        ${key==="brightness" ? nothing : html`<span>${label}</span><output>${values[key]}${unit}</output>`}
        <input type="range" aria-label=${label} min=${min} max=${max} .value=${String(values[key])}
          ?disabled=${locked}
          @input=${(e:Event)=>{
            const n = (e.target as HTMLInputElement).valueAsNumber;
            if (key === "brightness") {
              this.brightness.input(n, setBrightness, this.config?.live_dimming !== false);
              return;
            }
            if(this.colorChannel!==key) {
              this.colors.cancel();
              this.colorChannel=key;
            }
            this.draft[key]=n;
            if(this.config?.live_color!==false) this.colors.input(n,sendColor(key),true);
            this.requestUpdate();
          }}
          @pointercancel=${()=>{if (key === "brightness") this.brightness.cancel(); else {this.colors.cancel();this.draft={};this.requestUpdate()}}}
          @change=${(e:Event)=>{
            const n=(e.target as HTMLInputElement).valueAsNumber;
            if (key === "brightness") return this.brightness.commit(n, setBrightness);
            if (this.config?.live_color===false) return this.send(colorPayload(key,n));
            return this.colors.commit(n,sendColor(key)).then(()=>{
              if(this.draft[key]===n) delete this.draft[key];
              this.requestUpdate();
            });
          }}>
      </label>`;
    // One color dot. A tap applies its color. Holding it replaces it with the
    // light's current color, so "replace" says which saved list to change.
    const dot=(label:string,kind:string,[h,s]:number[],replace:()=>void)=>html`<button class=${kind}
      aria-label=${label} title="Hold to replace with the current color" style=${"--sample:"+pick(h,s)} ?disabled=${locked}
      @pointerdown=${(e:PointerEvent)=>{if(e.button===0) this.pressColor(replace)}}
      @pointerup=${()=>clearTimeout(this.swapTimer)} @pointerleave=${()=>this.cancelColor()}
      @pointercancel=${()=>this.cancelColor()} @contextmenu=${(e:Event)=>e.preventDefault()}
      @click=${()=>{if(this.swapped) this.swapped=false; else void this.send({hs_color:[h,s]})}}></button>`;
    const config=this.config;
    const glow=config.dynamic_background===false?0:Math.round(8+brightness*.38);
    return html`<ha-card class=${config.layout??"standard"} @click=${()=>buzz(config)}
      style=${surface(config)+`--glow:${glow}%;--bulb:${accent};--hue:hsl(${hue} 100% 50%);--level:${lit?brightness:0}%`}>
      <div class="lamp ${this.config.show_brightness !== false && this.config.slider==="side"?"side":""} ${lit?"on":""}">
        ${backdrop(this.hass,lamp,config.icon,lit)}
        <header>
          <button class="power" aria-label=${name+" power"} role="switch" aria-checked=${on}
            ?disabled=${locked} @contextmenu=${(e:Event)=>e.preventDefault()}
            @pointerdown=${(e:PointerEvent)=>this.beginDim(e,brightness,setBrightness,dim&&on)}
            @pointerup=${()=>this.endDim(true,setBrightness)}
            @pointercancel=${()=>this.endDim(false)}
            @click=${(e:MouseEvent)=>{if(!this.dimmed || !e.detail) void this.send(fade(config),on);this.dimmed=false}}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round">
              <path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM9 20h6m-5 3h4"/>
            </svg>
          </button>
          ${color||temp ? html`<button class="dot" aria-label="Light color" aria-expanded=${!!this.expanded}
            @click=${()=>this.expanded=!this.expanded}></button>` : nothing}
        </header>
        ${this.actions.button({...config,double_tap:config.double_tap??"full"},this.hass,lamp,html`
          <span class="value">${lit && dim ? brightness+"%" : this.hass.formatEntityState(lamp)}</span>
          <strong>${name}</strong>`)}
        ${dim && this.config.show_brightness !== false ? slider("brightness","Brightness",1,100,"%") : nothing}
      </div>
      ${this.expanded && (color||temp) ? html`<section>
        <header><strong>${name}</strong><button @click=${()=>this.expanded=false}>Done</button></header>
        ${color && temp ? html`<nav>
          <button aria-pressed=${!white} @click=${()=>this.white=false}>Color</button>
          <button aria-pressed=${white} @click=${()=>this.white=true}>White</button>
        </nav>` : nothing}
        ${white ? slider("kelvin","Temperature",lo,hi," K") : html`
          ${slider("hue","Hue",0,360,"°")}${slider("saturation","Saturation",0,100,"%")}`}
        <div class="presets">${white ? Array.from({length:6},(_,i)=>Math.round(lo+(hi-lo)*i/5)).map(v=>html`
          <button ?disabled=${locked} aria-label=${v+" K"} style=${"--sample:"+tint(v)}
            @click=${()=>this.send({color_temp_kelvin:v})}></button>`) :
          this.presets.map((c,i)=>dot(c[0]===BUILT_IN[i][1]&&c[1]===80?BUILT_IN[i][0]:"Color "+(i+1),"",c,
            ()=>this.saveColors(this.presets.map((old,j)=>j===i?[hue,saturation]:old),"presets")))}</div>
        ${!white && color?html`<div class="favorites">
          <button ?disabled=${locked||this.favorites.length>=8}
            @click=${()=>this.saveColors([...this.favorites,[hue,saturation]])}>+ Save color</button>
          ${this.favorites.map((c,i)=>html`<span>
            ${dot("Favorite "+(i+1),"saved",c,
              ()=>this.saveColors(this.favorites.map((old,j)=>j===i?[hue,saturation]:old)))}
            <button aria-label=${"Remove favorite "+(i+1)} @click=${()=>this.saveColors(this.favorites.filter((_,j)=>j!==i))}>×</button>
          </span>`)}
        </div>`:nothing}
      </section>` : nothing}
      ${timerFor(this.hass,lamp,config)}
      ${this.error || this.brightness.error || this.colors.error ? html`<p role="alert">${this.error || this.brightness.error || this.colors.error}</p>`:nothing}
    </ha-card>`;
  }

  static styles = [css`
    ha-card{display:block;overflow:hidden;border-radius:20px;color:var(--primary-text-color);--well:color-mix(in srgb,currentColor 9%,transparent)}
    .lamp,section{position:relative;padding:16px}
    .lamp{box-sizing:border-box;min-height:var(--spire-height,184px);overflow:hidden;isolation:isolate}
    .lamp .backdrop{top:50%}
    .on{background:radial-gradient(ellipse at var(--level) 105%,color-mix(in srgb,var(--bulb) var(--glow),transparent),transparent 70%)}
    .side{padding-right:44px}
    .side.on{background:radial-gradient(ellipse at 105% calc(100% - var(--level)),color-mix(in srgb,var(--bulb) var(--glow),transparent),transparent 65%)}
    header,nav,.presets,label{display:flex;align-items:center;justify-content:space-between}
    button,input{cursor:pointer}
    button{border:none;background:none;font:inherit;color:inherit;min-height:44px;display:grid;place-items:center}
    button:disabled,input:disabled{opacity:.55;cursor:default}
    .power,.dot{width:44px;border-radius:50%}
    .power{background:var(--well);border:1px solid currentColor}
    .on .power{color:var(--bulb);background:#22252b;box-shadow:0 0 15px color-mix(in srgb,var(--bulb) 35%,transparent)}
    .dot:before,.presets button:before{content:"";width:26px;height:26px;border-radius:50%;background:var(--sample,var(--bulb));box-shadow:0 0 0 1px #888}
    .dot:before{border:3px solid var(--card-background-color,#222)}
    .value{font:300 36px/48px system-ui;margin-top:7px;overflow-wrap:anywhere}
    strong{overflow-wrap:anywhere}
    section{border-top:1px solid var(--divider-color);font-size:14px}
    nav{background:var(--well);border-radius:14px;padding:3px}
    nav button,.presets button{flex:1;min-width:0}
    [aria-pressed=true]{background:var(--card-background-color);border-radius:12px}
    label{flex-wrap:wrap;margin:14px 0}
    input{width:100%;margin:0;appearance:none;height:40px;accent-color:var(--bulb);background:var(--track) center/100% 16px no-repeat}
    .hue{--track:linear-gradient(90deg,red,yellow,lime,cyan,blue,magenta,red)}
    .saturation{--track:linear-gradient(90deg,white,var(--hue))}
    .kelvin{--track:linear-gradient(90deg,#ffae58,#cce6ff)}
    .brightness{position:absolute;bottom:0;left:0;right:0;margin:0}
    .brightness input{height:44px;--track:linear-gradient(to right,var(--bulb) var(--level),var(--well) var(--level));background-size:100% 6px;background-position:bottom}
    .side .brightness{top:0;left:auto;width:44px}
    .side input{writing-mode:vertical-lr;direction:rtl;height:100%;--track:linear-gradient(to top,var(--bulb) var(--level),var(--well) var(--level));background-size:6px 100%;background-position:right}
    input::-webkit-slider-thumb{appearance:none;width:22px;height:22px;border-radius:50%;border:3px solid white;background:var(--bulb);box-shadow:0 1px 5px #0008}
    .brightness input::-webkit-slider-thumb{opacity:0}
    .brightness input::-moz-range-thumb{opacity:0}
    p{color:var(--error-color);padding:12px}
    .gesture{display:block;text-align:left;padding:0;position:relative;z-index:1;max-width:100%}
    .value{display:block}
    .power{touch-action:none;user-select:none;-webkit-touch-callout:none}
    .compact .lamp{min-height:var(--spire-height,115px);padding:10px 12px 34px}
    .compact .side{padding-right:48px}
    .compact header{float:right;gap:6px}
    .compact .value{font-size:25px;line-height:32px;margin:0}
    .compact .gesture{max-width:calc(100% - 100px)}
    .expanded .lamp{min-height:var(--spire-height,210px)}
    /* Mini: one slim row with the power button, name and color dot side by side.
       "display:contents" removes the header's own box, so its two buttons join
       that row, and "order" moves the color dot to the end. */
    .mini .lamp{display:flex;align-items:center;gap:10px;min-height:var(--spire-height,58px);padding:6px 12px 16px}
    .mini header{display:contents}
    .mini .lamp button{min-height:36px}
    .mini .power,.mini .dot{width:36px;flex:none}
    .mini .dot{order:1}
    .mini .gesture{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;flex:1;min-width:0}
    .mini strong{max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    .mini .value{order:1;margin:0;font:400 13px/16px system-ui;color:var(--secondary-text-color)}
    .mini .stamp{order:2}
    .mini .brightness input{height:16px}
    .mini .side{padding:6px 48px 6px 12px}
    .mini .side input{height:100%}
    .favorites,.favorites span{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
    .favorites span{background:var(--well);border-radius:24px}
    .saved:before{content:"";display:block;background:var(--sample);width:26px;height:26px;border-radius:50%}
    .favorites button{color:var(--primary-color)}
    .presets button,.saved{touch-action:manipulation;user-select:none;-webkit-touch-callout:none}
    spire-countdown,spire-scheduler{padding:14px}
  `,surfaceCSS];
}
registerCard("spire-light-test", SpireLightTest, "Spire Light Card",
  "Control brightness, color and white temperature for one light.", "light");
