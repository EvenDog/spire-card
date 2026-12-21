import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const browser = await chromium.launch({channel: "chrome", headless: true});
try {
  const page = await browser.newPage({viewport: {width: 760, height: 800}, deviceScaleFactor: 2});
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const js = await readFile("dist/spire-card.js");
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.pathname === "/hacsfiles/spire-card/spire-card.js")
      return route.fulfill({contentType: "text/javascript", body: js});
    if (url.pathname === "/") return route.fulfill({contentType: "text/html", body: `
      <style>
        body {margin:0; background:#10171f; font:16px/1.4 system-ui; color:#eff5fc;
          --primary-text-color:#eff5fc; --secondary-text-color:#bbcad7; --text-primary-color:#102335;
          --card-background-color:#212d39; --primary-color:#70d5ff; --divider-color:#394955;}
        main {display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:28px}
        article {display:grid;align-content:start;gap:14px}
        h2 {font-size:18px;margin:0}
      </style>
      <main><article><h2>Spire Media Player Card</h2></article><article><h2>Spire Light Card</h2></article></main>`});
    return route.abort();
  });
  await page.goto("http://dashboard.test/");
  await page.evaluate(async () => {
    customElements.define("ha-card", class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({mode:"open"}).innerHTML =
          "<style>:host{display:block;background:var(--card-background-color);border-radius:18px}</style><slot></slot>";
      }
    });
    await import("/hacsfiles/spire-card/spire-card.js?hacstag=110");
    window.calls = [];
    const states = {};
    const hass = {config:{components:[]}, states, formatEntityState:e => e.state[0].toUpperCase() + e.state.slice(1),
      callService:async (...args) => window.calls.push(args)};
    function add(type, entity, name, state, attrs={}) {
      states[entity] = {entity_id:entity, state, attributes:{friendly_name:name, ...attrs}};
      const card = document.createElement(type);
      card.setConfig({type:"custom:"+type,entity});
      card.hass = hass;
      const column = document.querySelectorAll("article")[type === "spire-light-test" ? 1 : 0];
      if (column.children.length > 1) {
        const title = document.createElement("h2");
        title.textContent = window.customCards.find(c => c.type === type).name;
        column.append(title);
      }
      column.append(card);
    }
    add("spire-media-player-card","media_player.study","Study speaker","playing",
      {media_title:"Coastline",media_artist:"Evening Radio",volume_level:0.42,supported_features:1|4|16|32|128|256|16384});
    states["media_player.tv"] = {entity_id:"media_player.tv",state:"paused",
      attributes:{friendly_name:"TV",supported_features:16384}};
    add("spire-switch-card","switch.porch","Porch lights","off");
    add("spire-card","light.desk","Desk lamp","on",{brightness:158,supported_color_modes:["brightness"]});
    add("spire-light-test","light.bedroom","Bedside lamp","on",
      {brightness:184,supported_color_modes:["hs","color_temp"],hs_color:[29,78]});
  });
  assert.deepEqual(await page.evaluate(() => window.customCards.map(c => c.name).sort()),
    ["Spire Light Card","Spire Media Player Card","Spire Switch Card","Spire Universal Card"]);
  assert.equal(await page.locator("spire-scheduler").count(),0);
  await page.getByRole("button",{name:"Light color",exact:true}).click();
  await page.getByRole("slider",{name:"Hue",exact:true}).waitFor();
  assert.equal(await page.getByText("Playing", {exact:true}).count(),1);
  await page.locator("main").screenshot({path:"preview.png"});
  await page.locator("spire-card").first().getByRole("switch").click();
  assert.deepEqual(await page.evaluate(() => window.calls),[["light","turn_off",{},{entity_id:"light.desk"}]]);
  const media = page.locator("spire-media-player-card");
  const light = page.locator("spire-light-test");
  const plug = page.locator("spire-switch-card");
  // HA reapplies the edited config to the same preview element.
  async function edit(card, changes) {
    await card.evaluate(async (el, fields) => {
      el.setConfig({type:"custom:"+el.localName,...fields});
      await el.updateComplete;
    }, changes);
  }
  assert.equal(await media.getByRole("slider",{name:"Volume"}).count(), 1);
  assert.equal(await media.getByText("Coastline").count(),1);
  await media.getByRole("button",{name:"Pause"}).click();
  await edit(media,{entity:"media_player.study",show_volume:false,show_now_playing:false});
  assert.equal(await media.getByRole("slider").count(),0);
  assert.equal(await media.getByText("Coastline").count(),0);
  await edit(media,{entity:"media_player.tv",name:"Living room"});
  assert.equal(await media.getByText("Living room").count(),1);
  await media.getByRole("button",{name:"Play",exact:true}).click();
  await edit(plug,{entity:"switch.porch",name:"Outside",show_state:false});
  assert.equal(await plug.locator(".state").count(),0);
  await plug.getByRole("switch").click();
  await edit(light,{entity:"light.bedroom",slider:"side"});
  assert.equal(await light.locator(".side .brightness").count(),1);
  await edit(light,{entity:"light.bedroom",show_brightness:false});
  assert.equal(await light.locator(".brightness").count(),0);
  assert.deepEqual(await page.evaluate(() => window.calls.slice(1)),[
    ["media_player","media_pause",{},{entity_id:"media_player.study"}],
    ["media_player","media_play",{},{entity_id:"media_player.tv"}],
    ["switch","turn_on",{},{entity_id:"switch.porch"}],
  ]);
  // Dispatch range events separately so we can check calls before release.
  const universal = page.locator("spire-card");
  async function range(card, label, value, event="input") {
    await card.getByRole("slider",{name:label, exact:true}).evaluate((el,[value,event])=>{
      el.value = String(value);
      el.dispatchEvent(new Event(event,{bubbles:true}));
    },[value,event]);
  }
  const takeCalls = () => page.evaluate(() => window.calls.splice(0));
  await takeCalls();
  for (const slider of ["bottom","side"]) {
    await edit(light,{entity:"light.bedroom",slider});
    await range(light,"Brightness",16);
    assert.deepEqual(await takeCalls(),[["light","turn_on",{brightness_pct:16},{entity_id:"light.bedroom"}]]);
    await range(light,"Brightness",71,"change");
    assert.deepEqual(await takeCalls(),[["light","turn_on",{brightness_pct:71},{entity_id:"light.bedroom"}]]);
  }
  await range(universal,"Brightness",32);
  assert.deepEqual(await takeCalls(),[["light","turn_on",{brightness_pct:32},{entity_id:"light.desk"}]]);
  await range(universal,"Brightness",32,"change");
  await edit(media,{entity:"media_player.study"});
  await range(media,"Volume",0);
  assert.deepEqual(await takeCalls(),[["media_player","volume_set",{volume_level:0},{entity_id:"media_player.study"}]]);
  await range(media,"Volume",58,"change");
  assert.deepEqual(await takeCalls(),[["media_player","volume_set",{volume_level:0.58},{entity_id:"media_player.study"}]]);
  await edit(media,{entity:"media_player.study",live_volume:false});
  await range(media,"Volume",11);
  assert.deepEqual(await takeCalls(),[]);
  await range(media,"Volume",12,"change");
  assert.deepEqual(await takeCalls(),[["media_player","volume_set",{volume_level:0.12},{entity_id:"media_player.study"}]]);
  // Use a real pointer drag and inspect commands before mouseup.
  await edit(light,{entity:"light.bedroom",slider:"bottom"});
  const brightness = light.getByRole("slider",{name:"Brightness"});
  await brightness.scrollIntoViewIfNeeded();
  const box = await brightness.boundingBox();
  const move = fraction => page.mouse.move(box.x + box.width * fraction, box.y + box.height/2);
  await move(0.25);
  await page.mouse.down();
  await move(0.52);
  await page.waitForTimeout(160);
  const during = await takeCalls();
  assert.ok(during.length >= 2);
  assert.equal(during.at(-1)[2].brightness_pct, Number(await brightness.inputValue()));
  await move(0.88);
  const final = Number(await brightness.inputValue());
  await page.mouse.up();
  await page.waitForTimeout(130);
  assert.equal((await takeCalls()).at(-1)[2].brightness_pct, final);
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
