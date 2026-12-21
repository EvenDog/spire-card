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
assert.deepEqual(window.customCards.map(c => c.type).sort(), ["spire-card", "spire-light-test"]);
for (const {type} of window.customCards) {
  assert.equal(registry.get(type).getStubConfig({}, [], ["light.office"]).entity, "light.office");
}
console.log("Both picker entries registered once from a single module.");
