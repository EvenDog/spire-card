import {LitElement,css,html,nothing} from "lit";
import {keyed} from "lit/directives/keyed.js";
import type {Appearance,HassEntity,HomeAssistant} from "./types";
import "./scheduler";

export function timerFor(hass:HomeAssistant,entity:HassEntity|undefined,config:Appearance) {
  if (!entity || !/^(light|switch|fan|media_player)\./.test(entity.entity_id)) return nothing;
  if (config.timer!==false && hass.config?.components.includes("spire") && hass.connection)
    return keyed(entity.entity_id,html`<spire-scheduler .hass=${hass} .entity=${entity}></spire-scheduler>`);
  if (!config.timer || (entity.entity_id.startsWith("media_player.") &&
      !(Number(entity.attributes.supported_features)&256))) return nothing;
  return keyed(entity.entity_id,html`<spire-countdown .hass=${hass} .entity=${entity}></spire-countdown>`);
}

// Fallback for installations without the scheduler. Never restore an old
// browser timeout after the user leaves the dashboard.
class Countdown extends LitElement {
  static properties={hass:{attribute:false},entity:{attribute:false},due:{state:true},error:{state:true}};
  declare hass:HomeAssistant;
  declare entity:HassEntity;
  declare due?:number;
  declare error?:string;
  private interval?:number;
  private stop(){
    window.clearInterval(this.interval);
    this.due=undefined;
  }
  disconnectedCallback(){super.disconnectedCallback();this.stop()}
  private start(e:SubmitEvent){
    e.preventDefault();
    this.stop();
    const minutes=Number(new FormData(e.currentTarget as HTMLFormElement).get("minutes"));
    if(!(minutes>=1 && minutes<=1440)) return;
    this.error="";
    const entity_id=this.entity.entity_id;
    this.due=Date.now()+minutes*60000;
    this.interval=window.setInterval(()=>{
      if(!this.due || Date.now()<this.due){this.requestUpdate();return}
      const late=Date.now()-this.due;
      this.stop();
      if(late>60000){this.error="Timer missed while this dashboard was asleep.";return}
      if(!this.isConnected || this.entity.entity_id!==entity_id) return;
      void this.hass.callService(entity_id.split(".")[0],"turn_off",{},{entity_id})
        .catch(()=>this.error="Could not turn off the device.");
    },1000);
  }
  protected render(){
    const left=Math.max(0,Math.ceil(((this.due??0)-Date.now())/1000));
    return html`<small>Dashboard timer · Keep this card open and awake.</small>
      ${this.due ? html`<div>Off in ${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}
        <button @click=${this.stop}>Cancel</button></div>` :
        html`<form @submit=${this.start}><label>Off in <input type="number" name="minutes"
          min="1" max="1440" value="15" required> min</label><button>Start timer</button></form>`}
      ${this.error?html`<small role="alert">${this.error}</small>`:nothing}`;
  }
  static styles=css`
    :host{display:block;font-size:14px}
    small{color:var(--secondary-text-color)}
    form,div{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:6px}
    button,input{color:inherit;background:color-mix(in srgb,var(--primary-color) 14%,transparent);
      font:inherit;border:none;border-radius:10px;padding:10px}
    input{width:4em}button{cursor:pointer}
  `;
}
if(!customElements.get("spire-countdown")) customElements.define("spire-countdown",Countdown);
