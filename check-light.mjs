import assert from "node:assert/strict";
import {build} from "vite";
import {writeFile,unlink} from "node:fs/promises";
const {output}=await build({configFile:false,logLevel:"silent",build:{write:false,ssr:"src/spire-light-test.ts"}});
const file = new URL("./.light-test-check.mjs",import.meta.url);
await writeFile(file,output[0].code,{flag:"wx"});
try {await import(file)} finally {await unlink(file)}
const Card=customElements.get("spire-light-test");
const card=new Card();
const calls=[];
const entity="light.test";
const attrs={supported_color_modes:["xy","color_temp"],hs_color:[25,50],brightness:128,min_color_temp_kelvin:2200,max_color_temp_kelvin:5500};
card.hass={states:{[entity]:{state:"on",attributes:attrs}},callService:async(...args)=>calls.push(args),formatEntityState:()=>"On"};
assert.throws(()=>card.setConfig({entity:"switch.desk"}));
card.setConfig({entity, live_dimming:false,live_color:false});
card.expanded=true;
function sliders(template) {
  if(Array.isArray(template))return template.flatMap(sliders);
  if(!template?.strings)return [];
  if(template.strings[0].includes("<label"))return [template.values];
  return template.values.flatMap(sliders);
}
async function move(channel,n,data) {
  const control=sliders(card.render()).find(v=>v[0]===channel);
  const handlers=control.filter(v=>typeof v==="function");
  const e={target:{valueAsNumber:n}};
  handlers[0](e);
  assert.equal(calls.length,0);
  await handlers.at(-1)(e);
  assert.deepEqual(calls.shift(),["light","turn_on",data,{entity_id:entity}]);
}
await move("hue",120,{hs_color:[120,50]});
await move("saturation",90,{hs_color:[25,90]});
await move("brightness",65,{brightness_pct:65});
card.white=true;
await move("kelvin",3100,{color_temp_kelvin:3100});
attrs.supported_color_modes=["onoff"];
assert.equal(sliders(card.render()).length,0);
attrs.supported_color_modes=["color_temp"];
assert.deepEqual(sliders(card.render()).map(v=>v[0]),["brightness","kelvin"]);
console.log("Mock light checks passed");
