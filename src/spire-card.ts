// The main card. It checks the user's settings, shows the entity's name and state,
// and adds the right controls for that type of device.
import { html, LitElement, nothing, type PropertyValues } from "lit";
import {timerFor} from "./timer";
import {surface,surfaceCSS,Gestures,buzz,backdrop} from "./experience";
import { LiveSlider } from "./live-slider";
import { cardForm, matchesDomain, registerCard } from "./editor";

import { hasControls, renderControls } from "./entities";
import { cardStyles } from "./styles";
import type { HomeAssistant, SpireCardConfig } from "./types";

const hideImage=(event:Event)=>{(event.target as HTMLImageElement).hidden=true};
const showImage=(event:Event)=>{(event.target as HTMLImageElement).hidden=false};

class SpireCard extends LitElement {
  private slider = new LiveSlider(this);
  private actions = new Gestures(this);
  static styles = [cardStyles,surfaceCSS];
  static readonly domain?: "media_player" | "switch";

  static getConfigForm() {
    return cardForm(this.domain);
  }

  // Lit watches these properties and renders the card again when they change.
  // "attribute: false" means hass is set from JavaScript, not written in HTML.
  // "state: true" means config is only used inside this card.
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    failedArt: { state: true },
  };

  // "declare" gives TypeScript the types without creating new class fields.
  // Ordinary fields would replace the watched ones, and Lit would miss changes.
  declare hass?: HomeAssistant;
  private declare config?: SpireCardConfig;
  // The address of album artwork that failed to load, so the card can show the
  // background icon instead. A new address is tried again.
  private declare failedArt?: string;

  /**
   * Returns starter settings when someone adds the card from HA's card picker.
   * HA passes entities that aren't on the dashboard yet, then those that are.
   * We choose the first one we can control, or any entity if there isn't one.
   * The "_" in "_hass" means HA passes this value but we don't use it.
   */
  static getStubConfig(
    _hass: HomeAssistant,
    entities: string[],
    entitiesFallback: string[],
  ): { entity: string } {
    const choices = [...entities, ...entitiesFallback];
    const domain = this.domain;
    if (domain) {
      return {entity: choices.find(id => matchesDomain(id, domain)) ?? domain + ".example"};
    }
    // "??" uses the next value if the one before it is missing.
    return {
      entity: choices.find(hasControls) ?? choices[0] ?? "light.example",
    };
  }

  /**
   * Returns the card's rough height in units of 50 pixels, which HA's masonry
   * layout uses to balance its columns. Heights vary, so 3 is a middle value.
   */
  getCardSize(): number {
    return this.config?.layout==="mini"?1:this.config?.layout==="compact"?2:this.config?.layout==="expanded"?5:3;
  }

  /**
   * Returns the card's size in HA's sections layout, which has 12 columns.
   * It starts at full width and can shrink to half. "auto" fits the height
   * to the card's content.
   */
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  /** HA calls this with the YAML settings. If it throws, HA shows the error. */
  setConfig(config: SpireCardConfig): void {
    if (typeof config.entity !== "string" || !config.entity.includes(".")) {
      throw new Error("Set 'entity' to an entity ID, such as light.desk_lamp");
    }
    const domain = (this.constructor as typeof SpireCard).domain;
    if (domain && !matchesDomain(config.entity, domain)) {
      throw new Error("Choose a " + domain.replace("_", " ") + " entity.");
    }
    if (this.config?.entity !== config.entity ||
        this.config.live_volume !== config.live_volume ||
        this.config.live_dimming !== config.live_dimming ||
        this.config.show_volume !== config.show_volume) this.slider.cancel();
    this.actions.cancel();
    this.config = config;
  }

  /**
   * Returns whether Lit needs to render the card again. HA sends a new hass when
   * any entity changes, so this skips changes that don't affect this card.
   */
  protected shouldUpdate(changed: PropertyValues): boolean {
    const previousHass = changed.get("hass") as HomeAssistant | undefined;
    if (changed.has("config") || changed.has("failedArt") || !previousHass || !this.hass || !this.config) {
      return true;
    }

    // HA creates a new object when an entity changes, so !== detects the change.
    // It also replaces formatEntityState when the language or number format changes.
    const entityId = this.config.entity;
    return (
      previousHass.connection !== this.hass.connection ||
      previousHass.config !== this.hass.config ||
      previousHass.themes !== this.hass.themes ||
      previousHass.states[entityId] !== this.hass.states[entityId] ||
      previousHass.formatEntityState !== this.hass.formatEntityState
    );
  }

  protected render() {
    if (!this.hass || !this.config) return nothing;

    const entity = this.hass.states[this.config.entity];
    if (!entity) {
      return html`
        <ha-card>
          <div class="message">Entity not found: ${this.config.entity}</div>
        </ha-card>
      `;
    }

    const config=this.config;
    const a=entity.attributes;
    const art=entity.entity_id.startsWith("media_player.") && entity.state!=="off" &&
      config.show_artwork!==false && typeof a.entity_picture==="string" &&
      /^(?:\/(?!\/)|https?:\/\/)/i.test(a.entity_picture) ? a.entity_picture : "";
    const rgb=Array.isArray(a.rgb_color) && a.rgb_color.length===3 && a.rgb_color.every(Number.isFinite)
      ? "rgb("+a.rgb_color.join(" ")+")" : "#ffbd73";
    const glow=config.dynamic_background!==false && entity.entity_id.startsWith("light.") &&
      (entity.state==="on" || this.slider.value!==undefined);
    const amount=6+(this.slider.value??Number(a.brightness??255)/2.55)*0.24;
    return html`
      <ha-card class=${config.layout??"standard"} style=${surface(config)}
        @click=${()=>buzz(config)}>
        ${art && art!==this.failedArt ? html`<img class="blur" alt="" referrerpolicy="no-referrer" src=${art}
          @error=${()=>{this.failedArt=art}} @load=${showImage}>`
          :backdrop(this.hass,entity,config.icon,["on","playing"].includes(entity.state))}
        <div class="content" style=${glow?"background:linear-gradient(115deg,color-mix(in srgb,"+
          rgb+" "+amount+"%,transparent),transparent)":""}>
          ${this.actions.button(config,this.hass,entity,html`
            ${art?html`<img class="cover" alt="" referrerpolicy="no-referrer" src=${art}
              @error=${hideImage} @load=${showImage}>`:nothing}
            <span class="name">${config.name?.trim() || (a.friendly_name ?? entity.entity_id)}</span>
            ${config.show_state===false?nothing:html`<span class="state">${this.hass.formatEntityState(entity)}</span>`}
          `)}
          ${renderControls(this.hass, entity, this.config, this.slider)}
          ${this.slider.error ? html`<div role="alert">${this.slider.error}</div>` : nothing}
          ${timerFor(this.hass,entity,config)}
        </div>
      </ha-card>
    `;
  }
}

class SpireMediaPlayerCard extends SpireCard {
  static readonly domain = "media_player";
}

class SpireSwitchCard extends SpireCard {
  static readonly domain = "switch";
}

registerCard("spire-card", SpireCard, "Spire Universal Card",
  "Pick any entity and automatically show its available controls.");
registerCard("spire-media-player-card", SpireMediaPlayerCard, "Spire Media Player Card",
  "Choose a speaker or TV for playback, volume and now playing.", SpireMediaPlayerCard.domain);
registerCard("spire-switch-card", SpireSwitchCard, "Spire Switch Card",
  "Control a switch or smart plug.", SpireSwitchCard.domain);
