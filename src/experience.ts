import {css,html,nothing,type LitElement} from "lit";
import type {Appearance,HassEntity,HomeAssistant,Shortcut} from "./types";

export function fade(config:Appearance) {
  const seconds = Number(config.transition);
  return seconds > 0 ? {transition: Math.min(seconds,10)} : {};
}

export function surface(config:Appearance) {
  const color = config.accent;
  const accent = Array.isArray(color) && color.length===3 && color.every(Number.isFinite)
    ? "--primary-color:rgb("+color.join(" ")+");" : "";
  // Only set when the user chose a height, so each layout keeps its own default.
  const height = Number(config.height)>0 ? "--spire-height:"+Number(config.height)+"px;" : "";
  return accent + height + "--round:"+Number(config.radius??18)+"px;--opacity:"+(100-Number(config.transparency??0))+"%;";
}
export function changed(config:Appearance, entity?:HassEntity) {
  if (!config.show_changed || !entity?.last_changed) return nothing;
  const date = new Date(entity.last_changed);
  return Number.isFinite(+date) ? html`<small class="stamp">Changed ${date.toLocaleString([],{
    month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}</small>` : nothing;
}
export function buzz(config:Appearance) {
  if (config.haptics && typeof navigator !== "undefined") navigator.vibrate?.(15);
}

/**
 * Draws a large, faint copy of the card's icon behind its text, like a watermark.
 * It shows the icon chosen in the editor, or the entity's own Home Assistant icon.
 * "active" turns it into a darker shadow while the device is on. The shadow is
 * stronger on dark themes, where a light one would not show.
 * Returns nothing when there is no chosen icon and no entity to take one from.
 */
export function backdrop(hass:HomeAssistant, entity:HassEntity|undefined, icon?:string, active=false) {
  const chosen = icon?.trim() || undefined;
  if (!chosen && !entity) return nothing;
  // ha-state-icon is Home Assistant's own element. The dots set JavaScript
  // properties on it instead of HTML attributes, because it expects objects.
  const dark = hass.themes?.darkMode ? "dark" : "";
  return html`<ha-state-icon class="backdrop ${active?"active":""} ${dark}" aria-hidden="true"
    .hass=${hass} .stateObj=${entity} .icon=${chosen}></ha-state-icon>`;
}

export const surfaceCSS = css`
  ha-card{display:block;overflow:hidden;position:relative;isolation:isolate;border-radius:var(--round);
    background:color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#fff)) var(--opacity),transparent)}
  .stamp{display:block;font-size:12px;color:var(--secondary-text-color);font-weight:400;margin-top:4px}
  .gesture{touch-action:manipulation;user-select:none;-webkit-touch-callout:none;cursor:pointer}
  .gesture:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  [role=alert]{color:var(--error-color);font-size:14px}
  /* The background icon. "z-index:-1" puts it behind the text, and a negative
     "right" pushes it past the card's edge, where the card cuts it off.
     "top" centers it on short cards. min() stops it at 80px, so it stays near
     the top instead of sliding down when a card grows taller. */
  .backdrop{position:absolute;z-index:-1;right:-28px;top:min(50%,80px);transform:translateY(-50%);display:block;
    width:150px;height:150px;--mdc-icon-size:150px;color:var(--secondary-text-color);opacity:.08;
    pointer-events:none;transition:color .3s,opacity .3s}
  .backdrop.active{color:#000;opacity:.12}
  .backdrop.active.dark{opacity:.4}
  .compact .backdrop{width:100px;height:100px;--mdc-icon-size:100px;right:-16px;top:min(50%,54px)}
  /* In Mini the icon sits left of the button on the right edge, so it stays visible. */
  .mini .backdrop{width:64px;height:64px;--mdc-icon-size:64px;right:64px;top:min(50%,36px)}
`;

export class Gestures {
  private holdTimer?: ReturnType<typeof setTimeout>;
  private tapTimer?: ReturnType<typeof setTimeout>;
  private skip = false;
  private origin?: [number,number];
  error = "";
  constructor(private host:LitElement) {
    host.addController({hostDisconnected:()=>this.cancel()});
  }
  cancel() {
    clearTimeout(this.holdTimer);
    clearTimeout(this.tapTimer);
    this.origin=undefined;
    this.tapTimer=undefined;
    this.error="";
  }
  button(config:Appearance, hass:HomeAssistant, entity:HassEntity|undefined,
         content:unknown, expand?:()=>void) {
    const id=entity?.entity_id;
    const domain=id?.split(".")[0];
    const second=config.double_tap ?? "none";
    const run=async(action?:Shortcut)=>{
      if (!action || action==="none") return;
      this.error="";
      try {
        if(action==="expand" && expand) return expand();
        if(!id || !entity) return;
        if(action==="details") {
          this.host.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:id},bubbles:true,composed:true}));
          return;
        }
        if(["unavailable","unknown"].includes(entity.state)) return;
        const target={entity_id:id};
        if(action==="full" && domain==="light")
          await hass.callService("light","turn_on",{brightness_pct:100,...fade(config)},target);
        else if(action==="play" && domain==="media_player")
          await hass.callService(domain,"media_play_pause",{},target);
        else if(action==="toggle" && domain && ["switch","light","fan","media_player"].includes(domain))
          await hass.callService(domain,entity.state==="off"?"turn_on":"turn_off",domain==="light"?fade(config):{},target);
        else this.error="This shortcut is unavailable for this entity.";
      } catch(err) {this.error=(err as Error).message || "Action failed."}
      finally {this.host.requestUpdate()}
    };
    return html`<button type="button" class="header gesture"
      @pointerdown=${(e:PointerEvent)=>{
        if(e.button!==0) return;
        this.skip=false;
        this.origin=[e.clientX,e.clientY];
        clearTimeout(this.holdTimer);
        if(config.hold && config.hold!=="none") this.holdTimer=setTimeout(()=>{
          this.skip=true;clearTimeout(this.tapTimer);this.tapTimer=undefined;void run(config.hold);
        },550);
      }}
      @pointermove=${(e:PointerEvent)=>{
        if(this.origin && Math.hypot(e.clientX-this.origin[0],e.clientY-this.origin[1])>10){
          this.skip=true;clearTimeout(this.holdTimer);
        }
      }}
      @pointerleave=${()=>clearTimeout(this.holdTimer)}
      @pointercancel=${()=>this.cancel()}
      @pointerup=${()=>{this.origin=undefined;clearTimeout(this.holdTimer)}}
      @contextmenu=${(e:Event)=>{if(config.hold && config.hold!=="none") e.preventDefault()}}
      @click=${(e:MouseEvent)=>{
        if(this.skip && e.detail) return;
        const single=()=>void run(config.tap??(expand?"expand":"details"));
        if(second==="none" || !e.detail) return single();
        if(this.tapTimer){clearTimeout(this.tapTimer);this.tapTimer=undefined;void run(second)}
        else this.tapTimer=setTimeout(()=>{this.tapTimer=undefined;single()},300);
      }}>
      ${content}${changed(config,entity)}
    </button>${this.error?html`<div role="alert">${this.error}</div>`:nothing}`;
  }
}
