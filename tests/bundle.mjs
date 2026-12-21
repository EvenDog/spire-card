import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

const {filename} = JSON.parse(await readFile("hacs.json", "utf8"));
assert.equal(filename, "spire-card.js");
assert.deepEqual(await readdir("dist"), [filename]);
globalThis.window = globalThis;
globalThis.HTMLElement = class {};
globalThis.document = {createTreeWalker: () => ({}), createComment: () => ({})};
const registry = new Map();
globalThis.customElements = {
  get: name => registry.get(name),
  define(name, component) {
    assert(!registry.has(name), "Duplicate element " + name);
    registry.set(name, component);
  }
};
for (const tag of [1, 2]) await import("../dist/" + filename + "?hacstag=" + tag);
const expected = {
  "spire-room-card": [undefined,"lights","temperature","occupancy","fan","player","timer_target"],
  "spire-card": [undefined, "show_state", "live_dimming", "live_volume"],
  "spire-media-player-card": ["media_player", "show_state", "show_now_playing", "show_volume", "live_volume"],
  "spire-switch-card": ["switch", "show_state"],
  "spire-light-test": ["light", "show_brightness", "slider", "live_dimming"],
};
assert.deepEqual(window.customCards.map(c => c.type).sort(), Object.keys(expected).sort());
for (const {type, getEntitySuggestion} of window.customCards) {
  const [domain, ...options] = expected[type];
  const Card = registry.get(type);
  const form = Card.getConfigForm();
  const fields = form.schema.map(f=>f.name);
  assert.equal(new Set(fields).size,fields.length);
  for(const k of ["layout","height","icon","accent","radius","transparency","timer","name","show_changed","haptics","tap","hold","double_tap",...options])
    assert.ok(fields.includes(k),k);
  assert.ok(form.schema.find(f=>f.name==="layout").selector.select.options.some(o=>o.value==="mini"));
  assert.ok(form.computeHelper({name:"height"}));
  for (const field of form.schema) assert.ok(form.computeLabel(field));
  if(type==="spire-room-card"){
    assert.equal(form.schema.find(f=>f.name==="lights").selector.entity.multiple,true);
    new Card().setConfig(Card.getStubConfig());
    continue;
  }
  assert.equal(form.schema[0].required, true);
  assert.equal(form.schema[0].selector.entity.filter?.domain, domain);
  for (const field of form.schema) assert.ok(form.computeLabel(field));
  const target = (domain ?? "light") + ".office";
  const stub = Card.getStubConfig({}, ["sensor.temp"], [target]);
  assert.equal(stub.entity, target);
  assert.equal(getEntitySuggestion({}, "sensor.temp"), null);
  const card = new Card();
  card.setConfig(stub);
  if (domain) {
    assert.deepEqual(getEntitySuggestion({}, target), {config:{type:"custom:"+type,entity:target}});
    assert.throws(() => card.setConfig({entity:"sensor.temp"}));
  }
}
console.log("All five visual forms, filters, suggestions and picker defaults passed.");
