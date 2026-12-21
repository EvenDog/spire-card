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
    if (url.pathname === "/cover.svg") return route.fulfill({contentType:"image/svg+xml",body:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#174558"/><circle cx="65" cy="36" r="22" fill="#ffc170"/><path d="M0 24L65 92L100 55V100H0" fill="#429d98"/><path d="M0 53L100 82V100H0" fill="#122638"/></svg>'});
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
    // A stand-in for HA's icon element. Like the real one, it draws a shape at
    // the size given by --mdc-icon-size, so the tests can see the icon.
    customElements.define("ha-state-icon", class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({mode:"open"}).innerHTML =
          '<svg viewBox="0 0 24 24" style="display:block;fill:currentColor;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)">' +
          '<path d="M12 2a7 7 0 0 0-4 12.7V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.3A7 7 0 0 0 12 2M9 21a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1H9z"/></svg>';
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
      {entity_picture:"/cover.svg",media_title:"Coastline",media_artist:"Evening Radio",volume_level:0.42,supported_features:1|4|16|32|128|256|16384});
    states["sensor.temp"]={entity_id:"sensor.temp",state:"72°F",attributes:{}};
    states["binary_sensor.motion"]={entity_id:"binary_sensor.motion",state:"on",attributes:{}};
    states["fan.study"]={entity_id:"fan.study",state:"off",attributes:{friendly_name:"Ceiling fan"}};
    states["media_player.tv"] = {entity_id:"media_player.tv",state:"paused",
      attributes:{friendly_name:"TV",supported_features:16384}};
    add("spire-switch-card","switch.porch","Porch lights","off");
    add("spire-card","light.desk","Desk lamp","on",{brightness:158,supported_color_modes:["brightness"]});
    add("spire-light-test","light.bedroom","Bedside lamp","on",
      {brightness:184,supported_color_modes:["hs","color_temp"],hs_color:[29,78]});
    const room=document.createElement("spire-room-card");
    room.hass=hass;
    room.setConfig({name:"Study",lights:["light.desk"],fan:"fan.study",temperature:"sensor.temp",
      occupancy:"binary_sensor.motion",player:"media_player.study"});
    const column=document.querySelector("article");
    column.append(Object.assign(document.createElement("h2"),{textContent:"Spire Room Card"}),room);
  });
  assert.deepEqual(await page.evaluate(() => window.customCards.map(c => c.name).sort()),
    ["Spire Light Card","Spire Media Player Card","Spire Room Card","Spire Switch Card","Spire Universal Card"]);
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
  const room=page.locator("spire-room-card");
  assert.equal(await room.getByText("Occupied").count(),1);
  await room.getByRole("button",{name:"Room controls"}).click();
  await room.getByRole("button",{name:"Ceiling fan power"}).click();
  assert.deepEqual(await takeCalls(),[["fan","turn_on",{},{entity_id:"fan.study"}]]);
  await room.getByRole("button",{name:"Room controls"}).click();
  assert.ok(await media.locator(".cover").evaluate(el=>el.naturalWidth>0));
  await media.evaluate(el=>{
    const player=el.hass.states["media_player.study"];
    Object.assign(player.attributes,{supported_features:player.attributes.supported_features|2|8|2048,
      source_list:["TV","Radio"],source:"TV",media_duration:180,media_position:24});
  });
  await edit(media,{entity:"media_player.study",remote:"remote.tv",favorite_apps:"Radio",
    commands:"UP,DOWN,LEFT,RIGHT,SELECT,BACK,HOME",collapse_volume:true});
  await media.getByRole("button",{name:"Mute",exact:true}).click();
  await media.getByRole("button",{name:"Radio",exact:true}).click();
  await range(media,"Seek",64,"change");
  await media.getByText("Remote",{exact:true}).click();
  await media.getByRole("button",{name:"OK",exact:true}).click();
  assert.deepEqual(await takeCalls(),[
    ["media_player","volume_mute",{is_volume_muted:true},{entity_id:"media_player.study"}],
    ["media_player","select_source",{source:"Radio"},{entity_id:"media_player.study"}],
    ["media_player","media_seek",{seek_position:64},{entity_id:"media_player.study"}],
    ["remote","send_command",{command:"SELECT"},{entity_id:"remote.tv"}]]);
  // The power button always shows the bulb. The chosen or inherited icon is
  // drawn large behind the card instead.
  const bulb = light.locator(".power svg");
  const icon = light.locator(".lamp > .backdrop");
  assert.ok(await bulb.isVisible());
  assert.equal(await light.locator(".power ha-state-icon").count(),0);
  // The background icon is drawn 150px wide, is faint, and ignores taps and
  // screen readers. The lamp is on, so it is a shadow: stronger on dark themes.
  const look = el=>{const s=getComputedStyle(el);return [s.pointerEvents,s.opacity,s.zIndex,el.ariaHidden]};
  assert.equal((await icon.locator("svg").boundingBox()).width,150);
  assert.deepEqual(await icon.evaluate(look),["none","0.12","-1","true"]);
  await light.evaluate(async el=>{el.hass={...el.hass,themes:{darkMode:true}};await el.updateComplete});
  assert.ok(await icon.evaluate(el=>el.classList.contains("dark")));
  await light.evaluate(async el=>{el.hass={...el.hass,themes:undefined};await el.updateComplete});
  // The other cards get the same background icon, and none beside the name.
  assert.equal(await plug.locator(".backdrop").count(),1);
  assert.deepEqual(await plug.locator(".backdrop").evaluate(look),["none","0.08","-1","true"]);
  await edit(universal,{entity:"light.desk",icon:"mdi:floor-lamp"});
  assert.equal(await universal.locator(".backdrop").evaluate(el=>el.icon),"mdi:floor-lamp");
  assert.equal(await page.locator("ha-icon").count(),0);
  // Album artwork replaces the icon. If the artwork fails to load, the icon returns.
  const picture = address => media.evaluate(async (el,address)=>{
    const player=el.hass.states["media_player.study"];
    el.hass={...el.hass,states:{...el.hass.states,"media_player.study":{
      ...player,attributes:{...player.attributes,entity_picture:address}}}};
    await el.updateComplete;
  },address);
  assert.equal(await media.locator(".blur").count(),1);
  assert.equal(await media.locator(".backdrop").count(),0);
  await picture("/missing.png");
  await media.locator(".backdrop").waitFor({state:"attached"});
  assert.equal(await media.locator(".blur").count(),0);
  await picture("/cover.svg");
  assert.equal(await media.locator(".blur").count(),1);
  assert.equal(await media.locator(".backdrop").count(),0);
  // A room has no device of its own, so it shows an icon only when one is chosen.
  assert.equal(await room.locator(".backdrop").count(),0);
  await edit(room,{name:"Study",icon:"mdi:sofa"});
  assert.equal(await room.locator(".backdrop").evaluate(el=>el.icon),"mdi:sofa");
  await edit(room,{name:"Study"});
  assert.equal(await room.locator(".backdrop").count(),0);
  await light.evaluate(async el=>{
    const lamp=el.hass.states["light.bedroom"];
    el.hass={...el.hass,states:{...el.hass.states,"light.bedroom":{
      ...lamp,attributes:{...lamp.attributes,icon:"mdi:lamp"}}}};
    await el.updateComplete;
  });
  assert.equal(await icon.evaluate(el=>el.stateObj.attributes.icon),"mdi:lamp");
  assert.equal(await icon.evaluate(el=>el.icon),undefined);
  await edit(light,{entity:"light.bedroom",icon:"mdi:floor-lamp"});
  assert.equal(await icon.evaluate(el=>el.icon),"mdi:floor-lamp");
  assert.equal(await light.locator(".gesture ha-icon").count(),0);
  await edit(light,{entity:"light.bedroom",icon:""});
  assert.equal(await icon.evaluate(el=>el.icon),undefined);
  assert.equal(await icon.evaluate(el=>el.stateObj.attributes.icon),"mdi:lamp");
  await edit(light,{entity:"light.bedroom",layout:"expanded",transition:2,timer:true,icon:"mdi:floor-lamp"});
  await light.locator(".power").click();
  await light.locator(".gesture").dblclick();
  assert.deepEqual(await takeCalls(),[
    ["light","turn_off",{transition:2},{entity_id:"light.bedroom"}],
    ["light","turn_on",{brightness_pct:100,transition:2},{entity_id:"light.bedroom"}]]);
  await light.getByText("+ Save color",{exact:true}).click();
  await light.getByRole("button",{name:"Favorite 1",exact:true}).click();
  assert.deepEqual((await takeCalls())[0][2],{hs_color:[29,78]});
  // Holding a color dot replaces it with the light's current color. A tap applies it.
  const dot = name => light.getByRole("button",{name,exact:true});
  async function hold(name) {
    await dot(name).hover();
    await page.mouse.down();
    await page.waitForTimeout(700);
    await page.mouse.up();
  }
  await dot("Rose").click();
  assert.deepEqual((await takeCalls())[0][2],{hs_color:[350,80]});
  await hold("Rose");
  assert.deepEqual(await takeCalls(),[]);
  assert.equal(await dot("Rose").count(),0);
  await dot("Color 1").click();
  assert.deepEqual((await takeCalls())[0][2],{hs_color:[29,78]});
  // A short press that slides off the dot replaces nothing.
  await dot("Amber").hover();
  await page.mouse.down();
  await page.mouse.move(0,0);
  await page.waitForTimeout(700);
  await page.mouse.up();
  assert.equal(await dot("Amber").count(),1);
  // The user's own saved colors are replaced the same way.
  const recolor = hs => light.evaluate(async (el,hs)=>{
    const lamp=el.hass.states["light.bedroom"];
    el.hass={...el.hass,states:{...el.hass.states,"light.bedroom":{...lamp,attributes:{...lamp.attributes,hs_color:hs}}}};
    await el.updateComplete;
  },hs);
  await recolor([200,50]);
  await hold("Favorite 1");
  await recolor([29,78]);
  await dot("Favorite 1").click();
  assert.deepEqual(await takeCalls(),[["light","turn_on",{hs_color:[200,50]},{entity_id:"light.bedroom"}]]);
  // Replaced dots are saved in the browser, so they return when the card loads again.
  const lightConfig={entity:"light.bedroom",layout:"expanded",transition:2,timer:true,icon:"mdi:floor-lamp"};
  await edit(light,{entity:"light.desk"});
  await edit(light,lightConfig);
  assert.equal(await dot("Color 1").count(),1);
  assert.equal(await dot("Amber").count(),1);
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem("spire.colors.light.bedroom"))),[[200,50]]);
  await light.getByRole("button",{name:"Remove favorite 1"}).click();
  await range(light,"Hue",110);
  assert.deepEqual((await takeCalls())[0][2],{hs_color:[110,78]});
  await range(light,"Hue",150,"change");
  assert.deepEqual((await takeCalls())[0][2],{hs_color:[150,78]});
  await light.getByText("Start timer").click();
  await light.getByText("Cancel",{exact:true}).click();
  const power=await light.locator(".power").boundingBox();
  await light.locator(".power").hover();
  await page.mouse.down();
  await page.waitForTimeout(710);
  await page.mouse.up();
  const dim=await takeCalls();
  assert.ok(power && dim.length && dim.every(call=>call[1]==="turn_on" && call[2].brightness_pct<72));
  await edit(plug,{entity:"switch.porch",layout:"compact",tap:"toggle",hold:"details",accent:[30,150,220]});
  await plug.locator(".gesture").click();
  assert.deepEqual(await takeCalls(),[["switch","turn_on",{},{entity_id:"switch.porch"}]]);
  assert.equal((await plug.locator(".backdrop svg").boundingBox()).width,100);
  // Mini is one slim row that keeps the power button, readout, color dot and
  // brightness bar. The minimum height can make a card taller, never clip it.
  const tall = async locator => Math.round((await locator.boundingBox()).height);
  await edit(light,{entity:"light.bedroom",layout:"compact"});
  const compactHeight = await tall(light.locator(".lamp"));
  await edit(light,{entity:"light.bedroom",layout:"mini"});
  assert.ok(await tall(light.locator(".lamp")) <= 60 && compactHeight >= 115);
  for (const part of [".power",".dot",".value",".brightness input"]) assert.ok(await light.locator(part).isVisible(),part);
  await light.locator(".power").click();
  await light.locator(".dot").click();
  await light.getByRole("slider",{name:"Hue",exact:true}).waitFor();
  assert.deepEqual(await takeCalls(),[["light","turn_off",{},{entity_id:"light.bedroom"}]]);
  await edit(light,{entity:"light.bedroom",layout:"mini",height:120});
  assert.equal(await tall(light.locator(".lamp")),120);
  await edit(light,{entity:"light.bedroom",layout:"standard",height:20});
  assert.ok(await tall(light.locator(".lamp")) > 100);
  for (const card of [plug,universal,media,room]) {
    await edit(card,{...await card.evaluate(el=>el.config),layout:"standard",height:0});
    const standard = await tall(card);
    await edit(card,{...await card.evaluate(el=>el.config),layout:"mini"});
    assert.ok(await tall(card) < standard, await card.evaluate(el=>el.localName));
    await edit(card,{...await card.evaluate(el=>el.config),height:400});
    assert.ok(await tall(card) >= 400);
    await edit(card,{...await card.evaluate(el=>el.config),layout:"standard",height:0});
  }
  await page.clock.install();
  await edit(room,{name:"Study",timer:true,timer_target:"fan.study"});
  await room.getByRole("spinbutton").fill("1");
  await room.getByText("Start timer").click();
  await page.clock.fastForward(61000);
  assert.deepEqual(await takeCalls(),[["fan","turn_off",{},{entity_id:"fan.study"}]]);
  await room.getByRole("spinbutton").fill("1");
  await room.getByText("Start timer").click();
  await edit(room,{name:"Study",timer:true,timer_target:"light.desk"});
  await page.clock.fastForward(61000);
  assert.deepEqual(await takeCalls(),[]);
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
