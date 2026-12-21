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
      <main><article><h2>Spire Card</h2></article><article><h2>Spire Light Card</h2></article></main>`});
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
    await import("/hacsfiles/spire-card/spire-card.js?hacstag=100");
    window.calls = [];
    const states = {};
    const hass = {config:{components:[]}, states, formatEntityState:e => e.state === "on" ? "On" : "Off",
      callService:async (...args) => window.calls.push(args)};
    function add(type, entity, name, state, attrs={}) {
      states[entity] = {entity_id:entity, state, attributes:{friendly_name:name, ...attrs}};
      const card = document.createElement(type);
      card.setConfig({type:"custom:"+type,entity});
      card.hass = hass;
      document.querySelectorAll("article")[type === "spire-card" ? 0 : 1].append(card);
    }
    add("spire-card","light.desk","Desk lamp","on",{brightness:158,supported_color_modes:["brightness"]});
    add("spire-card","switch.porch","Porch lights","off");
    add("spire-card","switch.fountain","Garden fountain","on");
    add("spire-light-test","light.bedroom","Bedside lamp","on",
      {brightness:184,supported_color_modes:["hs","color_temp"],hs_color:[29,78]});
  });
  assert.deepEqual(await page.evaluate(() => window.customCards.map(c => c.name).sort()),
    ["Spire Card","Spire Light Card"]);
  assert.equal(await page.locator("spire-scheduler").count(),0);
  await page.getByRole("button",{name:"Light color",exact:true}).click();
  await page.getByRole("slider",{name:"Hue",exact:true}).waitFor();
  await page.locator("main").screenshot({path:"preview.png"});
  await page.locator("spire-card").first().getByRole("switch").click();
  assert.deepEqual(await page.evaluate(() => window.calls),[["light","turn_off",{},{entity_id:"light.desk"}]]);
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
