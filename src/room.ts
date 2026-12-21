import {LitElement,css,html,nothing} from "lit";
import {repeat} from "lit/directives/repeat.js";
import {appearance,field,heightHelp,registerCard,scale,textField} from "./editor";
import {Gestures,backdrop,buzz,fade,surface,surfaceCSS} from "./experience";
import type {Appearance,HomeAssistant} from "./types";
import {timerFor} from "./timer";

interface Room extends Appearance {
  name?:string;
  lights?:string[];
  fan?:string;
  player?:string;
  temperature?:string;
  occupancy?:string;
  timer_target?:string;
}

class SpireRoom extends LitElement {
  static properties={hass:{attribute:false},config:{state:true},expanded:{state:true},error:{state:true}};
  declare hass?:HomeAssistant;
  declare config?:Room;
  declare expanded:boolean;
  declare error?:string;
  private actions=new Gestures(this);

  static getConfigForm(){
    return {schema:[
      textField("name","Room name"),
      {name:"lights",label:"Lights",selector:{entity:{filter:{domain:"light"},multiple:true}}},
      field("fan","Ceiling fan","fan"),field("player","Media player","media_player"),
      field("temperature","Temperature","sensor"),field("occupancy","Occupancy","binary_sensor"),
      scale("transition","Light power fade (seconds)",10,0,0.5),
      ...appearance("room"),
      {name:"timer_target",label:"Countdown device",selector:{entity:{
        filter:{domain:["light","fan","media_player","switch"]}}}},
    ],computeLabel:(f:{label:string})=>f.label,
    computeHelper:(f:{name:string})=>f.name==="height"?heightHelp:f.name==="icon"?"Shown large and faint behind the card.":f.name==="timer_target"?
      "Select the device this timer controls. Keep the card open without the Spire integration.":undefined};
  }

  static getStubConfig(){return {name:"My room"}}
  setConfig(config:Room){
    if(!this.config || config.layout!==this.config.layout) this.expanded=config.layout==="expanded";
    this.actions.cancel();
    this.error="";
    this.config=config;
  }

  private async send(id:string,service:string) {
    this.error="";
    const domain=id.split(".")[0];
    try {await this.hass!.callService(domain,service,domain==="light"?fade(this.config!):{},{entity_id:id})}
    catch(err){this.error=(err as Error).message||"Could not control this device."}
  }

  private row(id:string){
    const e=this.hass!.states[id];
    if(!e) return html`<div>${id} · Missing</div>`;
    const on=e.state!=="off";
    const available=!["unavailable","unknown"].includes(e.state);
    const media=id.startsWith("media_player.");
    const flags=Number(e.attributes.supported_features);
    const playing=["playing","buffering"].includes(e.state);
    const details=()=>this.dispatchEvent(new CustomEvent("hass-more-info",{
      bubbles:true,composed:true,detail:{entityId:id}}));
    return html`<div class="row">
      <button class="device" @click=${details}>${e.attributes.friendly_name||id}
        <small>${this.hass!.formatEntityState(e)}</small></button>
      ${media && on && (flags & (playing?1:16384))?html`<button class="chip" ?disabled=${!available}
        @click=${()=>this.send(id,playing?"media_pause":"media_play")}>${playing?"Pause":"Play"}</button>`:nothing}
      ${!media || flags&(on?256:128)?html`<button class="chip" aria-pressed=${on&&available}
        aria-label=${String(e.attributes.friendly_name||id)+" power"} ?disabled=${!available}
        @click=${()=>this.send(id,on?"turn_off":"turn_on")}>${on&&available?"On":"Off"}</button>`:nothing}
    </div>`;
  }

  protected render(){
    const h=this.hass,c=this.config;
    if(!h||!c)return nothing;
    const lights=Array.isArray(c.lights)?c.lights.filter(id=>id.startsWith("light.")):[];
    const ids=[...new Set([...lights,c.fan,c.player].filter((id):id is string=>
      !!id && /^(light|fan|media_player)\./.test(id)))];
    const temp=c.temperature?h.states[c.temperature]:undefined;
    const motion=c.occupancy?h.states[c.occupancy]:undefined;
    const target=c.timer_target?h.states[c.timer_target]:undefined;
    const changed=[...ids.map(id=>h.states[id]),temp,motion].filter(Boolean)
      .sort((a,b)=>String(b?.last_changed).localeCompare(String(a?.last_changed)))[0];
    const state=(id:string)=>h.states[id]?h.formatEntityState(h.states[id]!):"Missing";
    const expand=()=>this.expanded=!this.expanded;
    return html`<ha-card class=${c.layout??"standard"} style=${surface(c)} @click=${()=>buzz(c)}>
      ${backdrop(h,undefined,c.icon)}
      <div class="row">
        ${this.actions.button(c,h,changed,html`<strong>${c.name||"My room"}</strong>`,expand)}
        ${temp?html`<b>${h.formatEntityState(temp)}</b>`:nothing}
        <button class="chip" aria-label="Room controls" aria-expanded=${!!this.expanded} @click=${expand}>
          ${this.expanded?"−":"+"}</button>
      </div>
      <div class="summary">
        ${motion?html`<span class=${motion.state==="on"?"active":""}>${motion.state==="on"?"Occupied":
          motion.state==="off"?"Clear":h.formatEntityState(motion)}</span>`:nothing}
        ${lights.length?html`<span>${lights.filter(id=>h.states[id]?.state==="on").length}/${lights.length} lights on</span>`:nothing}
        ${c.fan?html`<span>Fan · ${state(c.fan)}</span>`:nothing}
        ${c.player?html`<span>Media · ${state(c.player)}</span>`:nothing}
        ${!ids.length&&!temp&&!motion?html`<small>Choose devices in the card editor.</small>`:nothing}
      </div>
      ${this.expanded?repeat(ids,id=>id,id=>this.row(id)):nothing}
      ${this.error?html`<div role="alert">${this.error}</div>`:nothing}
      ${c.timer?target?html`<div class="timer">${target.attributes.friendly_name||target.entity_id}
        ${timerFor(h,target,c)}</div>`:html`<small>Choose a countdown device in the editor.</small>`:nothing}
    </ha-card>`;
  }
  static styles=[surfaceCSS,css`
    ha-card{padding:18px;color:var(--primary-text-color);box-sizing:border-box;min-height:var(--spire-height,0px)}
    .compact{padding:10px}.expanded{padding:22px}
    .row,.summary{display:flex;align-items:center;gap:8px}
    .summary{flex-wrap:wrap;margin:10px 0;font-size:13px}
    .summary span,.chip{background:color-mix(in srgb,currentColor 8%,transparent);border-radius:20px;padding:6px 10px}
    .summary .active,.chip[aria-pressed=true]{background:var(--primary-color);color:var(--text-primary-color)}
    .row+.row,.summary+.row,.timer{padding-top:8px;margin-top:8px;border-top:1px solid var(--divider-color)}
    strong,b{font-size:1.25em}b{color:var(--primary-color)}
    button{cursor:pointer;background:none;border:0;font:inherit;color:inherit;min-height:40px;min-width:40px;padding:0}
    .device,.header{flex:1;text-align:left;overflow-wrap:anywhere}
    small{display:block;color:var(--secondary-text-color)}
    .mini{padding:4px 12px}.mini .summary{margin:2px 0 6px}
    .mini button{min-height:32px;min-width:32px}.mini strong,.mini b{font-size:1.05em}
  `];
}
registerCard("spire-room-card",SpireRoom,"Spire Room Card","See room conditions and expand to control individual devices.");
