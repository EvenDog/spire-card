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
  return accent + "--round:"+Number(config.radius??18)+"px;--opacity:"+(100-Number(config.transparency??0))+"%;";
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

export const surfaceCSS = css`
  ha-card{display:block;overflow:hidden;border-radius:var(--round);
    background:color-mix(in srgb,var(--ha-card-background,var(--card-background-color,#fff)) var(--opacity),transparent)}
  .stamp{display:block;font-size:12px;color:var(--secondary-text-color);font-weight:400;margin-top:4px}
  .gesture{touch-action:manipulation;user-select:none;-webkit-touch-callout:none;cursor:pointer}
  .gesture ha-icon{color:var(--primary-color);margin-inline-end:6px}
  .gesture:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  [role=alert]{color:var(--error-color);font-size:14px}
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
    const second=config.double_tap ?? (domain==="light"?"full":"none");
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
      ${config.icon?html`<ha-icon .icon=${config.icon}></ha-icon>`:nothing}
      ${content}${changed(config,entity)}
    </button>${this.error?html`<div role="alert">${this.error}</div>`:nothing}`;
  }
}
