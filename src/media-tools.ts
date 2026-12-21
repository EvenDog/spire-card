import {LitElement,css,html,nothing} from "lit";
import type {HomeAssistant,HassEntity,SpireCardConfig} from "./types";

const durationText=(seconds:number)=>{
  const s=Math.floor(seconds);
  return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
};
class MediaTools extends LitElement {
  static properties={hass:{attribute:false},entity:{attribute:false},config:{attribute:false},
    seek:{state:true},error:{state:true}};
  declare hass:HomeAssistant;
  declare entity:HassEntity;
  declare config:SpireCardConfig;
  declare seek?:number;
  declare error?:string;
  private interval?:number;
  disconnectedCallback(){super.disconnectedCallback();this.stop()}
  connectedCallback(){super.connectedCallback();this.requestUpdate()}
  private stop(){window.clearInterval(this.interval);this.interval=undefined}
  protected updated(){
    if(this.isConnected && this.entity.state==="playing" && this.config.show_progress!==false &&
        Number(this.entity.attributes.media_duration)>0) {
      this.interval??=window.setInterval(()=>this.requestUpdate(),1000);
    }else this.stop();
  }
  private async send(service:string,data:Record<string,unknown>){
    const remote=service==="send_command";
    const entity_id=remote?this.config.remote:this.entity.entity_id;
    if(!entity_id) return;
    this.error="";
    try {await this.hass.callService(remote?"remote":"media_player",service,data,{entity_id})}
    catch(err){this.error=(err as Error).message||"Media command failed."}
  }
  protected render(){
    const a=this.entity.attributes;
    const flags=Number(a.supported_features);
    const duration=Number(a.media_duration);
    const elapsed=(Date.now()-Date.parse(String(a.media_position_updated_at)))/1000;
    const position=this.seek??Math.max(0,Math.min(duration,Number(a.media_position)+
      (this.entity.state==="playing" && Number.isFinite(elapsed)?Math.max(0,elapsed):0)));
    const sources=(flags&2048) && Array.isArray(a.source_list)?a.source_list.map(String):[];
    const favorites=(this.config.favorite_apps||"").split(",").map(s=>s.trim()).filter(Boolean);
    const select=(name:string)=>this.send("select_source",{source:name});
    const commands=(this.config.commands||"").split(",").map(v=>v.trim());
    const keys=["DPAD_UP","DPAD_DOWN","DPAD_LEFT","DPAD_RIGHT","DPAD_CENTER","BACK","HOME"];
    return html`
      ${this.config.show_progress!==false && duration>0 && Number.isFinite(position)?html`
        <div class="timeline"><span>${durationText(position)}</span>
          ${flags&2 ? html`<input type="range" aria-label="Seek" min="0" max=${duration}
            .value=${String(position)} @input=${(e:Event)=>this.seek=(e.target as HTMLInputElement).valueAsNumber}
            @pointercancel=${()=>this.seek=undefined}
            @change=${(e:Event)=>{
              const seek_position=(e.target as HTMLInputElement).valueAsNumber;
              this.seek=undefined; void this.send("media_seek",{seek_position});
            }}>`:html`<progress aria-label="Progress" max=${duration} value=${position}></progress>`}
          <span>${durationText(duration)}</span></div>`:nothing}
      <div class="tools">
        ${flags&8?html`<button aria-pressed=${!!a.is_volume_muted} @click=${()=>this.send("volume_mute",
          {is_volume_muted:!a.is_volume_muted})}>${a.is_volume_muted?"Unmute":"Mute"}</button>`:nothing}
        ${sources.length && this.config.sources!==false?html`<select aria-label="Source"
          @change=${(e:Event)=>select((e.target as HTMLSelectElement).value)}>
          <option disabled ?selected=${!sources.includes(String(a.source))}>Source</option>
          ${sources.map(name=>html`<option ?selected=${name===a.source} .value=${name}>${name}</option>`)}
          </select>`:nothing}
      </div>
      ${favorites.some(name=>sources.includes(name))?html`<div class="tools">
        ${favorites.filter(name=>sources.includes(name)).map(name=>html`<button
          aria-pressed=${name===a.source} @click=${()=>select(name)}>${name}</button>`)}</div>`:nothing}
      ${this.config.remote?.startsWith("remote.")?html`<details><summary>Remote</summary><div class="remote">
        ${["Up","Down","Left","Right","OK","Back","Home"].map((label,i)=>html`
          <button aria-label=${label} @click=${()=>this.send("send_command",{command:commands[i]||keys[i]})}>
          ${["↑","↓","←","→","OK","Back","Home"][i]}</button>`)}
      </div></details>`:nothing}
      ${this.error?html`<div role="alert">${this.error}</div>`:nothing}`;
  }
  static styles=css`
    :host{display:grid;gap:10px;min-width:0}
    .tools,.timeline{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .tools:empty{display:none}
    .timeline{font-size:12px;font-variant-numeric:tabular-nums;flex-wrap:nowrap}
    input,progress{accent-color:var(--primary-color);min-width:0;flex:1;width:0}
    button,select{background:color-mix(in srgb,currentColor 9%,transparent);border:0;
      border-radius:12px;min-height:40px;cursor:pointer;color:inherit;padding:0 12px;font:inherit}
    select{min-width:0;flex:1}option{color:var(--primary-text-color);background:var(--card-background-color)}
    [aria-pressed=true],.remote button:nth-child(5){background:var(--primary-color);color:var(--text-primary-color)}
    summary{cursor:pointer;padding:8px 0}
    .remote{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:270px;margin:0 auto}
    .remote button{border-radius:22px;min-height:44px;padding:0 5px}
    .remote button:nth-child(-n+4){font-size:21px}
    .remote button:nth-child(1){grid-area:1/2}.remote button:nth-child(2){grid-area:3/2}
    .remote button:nth-child(3){grid-area:2/1}.remote button:nth-child(4){grid-area:2/3}
    .remote button:nth-child(5){grid-area:2/2}.remote button:nth-child(6){grid-area:3/1}
    .remote button:nth-child(7){grid-area:3/3}
  `;
}
if(!customElements.get("spire-media-tools")) customElements.define("spire-media-tools",MediaTools);
