// Runs the local preview. It imitates the parts of Home Assistant our card uses:
// the <ha-card> background, the hass object, and how devices respond to commands.
import "../src/spire-card";
import type { HassEntity, HomeAssistant, SpireCardConfig } from "../src/types";
import { fakeEntities } from "./fake-entities";

type CardElement = HTMLElement & {
  hass: HomeAssistant;
  setConfig(config: SpireCardConfig): void;
};

/** A simple stand-in for HA's <ha-card>. <slot> is where the card content goes. */
class FakeHaCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host {
          display: block;
          border: 1px solid var(--divider-color);
          border-radius: 12px;
          background: var(--card-background-color);
        }
      </style>
      <slot></slot>
    `;
  }
}
customElements.define("ha-card", FakeHaCard);

const cards: CardElement[] = [];
const cardList = document.querySelector("#cards")!;
const activityLog = document.querySelector("#log")!;

/** Adds a line to the top of the activity log. */
function logActivity(text: string): void {
  const logItem = document.createElement("li");
  logItem.textContent = text;
  activityLog.prepend(logItem);
}

/** Returns a copy of a fake entity as it would be after the command runs. */
function applyCommand(
  entity: HassEntity,
  service: string,
  data: Record<string, unknown>,
): HassEntity {
  const updated = { ...entity, attributes: { ...entity.attributes } };
  const isPlayer = entity.entity_id.startsWith("media_player.");

  if (service === "turn_on") updated.state = isPlayer ? "idle" : "on";
  if (service === "turn_off") updated.state = "off";
  if (service === "media_play") updated.state = "playing";
  if (service === "media_pause") updated.state = "paused";
  if (Array.isArray(entity.attributes.supported_color_modes)) {
    // Like HA, clear the brightness when a light turns off. Fake lights always
    // turn back on at full brightness, unless the command sets a different one.
    if (service === "turn_off") updated.attributes.brightness = null;
    if (service === "turn_on") updated.attributes.brightness ??= 255;
  }
  if (typeof data.brightness_pct === "number") {
    updated.attributes.brightness = Math.round((data.brightness_pct / 100) * 255);
  }
  if (typeof data.volume_level === "number") {
    updated.attributes.volume_level = data.volume_level;
  }
  return updated;
}

let hass: HomeAssistant = {
  states: Object.fromEntries(
    fakeEntities.map((entity) => [entity.entity_id, entity]),
  ),

  async callService(domain, service, data = {}, target) {
    logActivity(`${domain}.${service} ${JSON.stringify({ ...target, ...data })}`);

    const entity = target && hass.states[target.entity_id];
    if (!entity) throw new Error("The command has no known entity");

    // Wait briefly, as a real device would.
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (entity.entity_id === "light.faulty") throw new Error("Fake device failure");

    // Like HA, create new objects instead of changing the old ones.
    const updated = applyCommand(hass.states[entity.entity_id]!, service, data);
    hass = { ...hass, states: { ...hass.states, [entity.entity_id]: updated } };
    for (const card of cards) card.hass = hass;
  },

  formatEntityState(entity) {
    const unit = entity.attributes.unit_of_measurement ?? "";
    return entity.state.charAt(0).toUpperCase() + entity.state.slice(1) + unit;
  },
};

// Add one card per fake entity, plus one for an entity that doesn't exist.
const entityIds = [...Object.keys(hass.states), "light.does_not_exist"];
for (const entityId of entityIds) {
  const card = document.createElement("spire-card") as CardElement;
  card.setConfig({ type: "custom:spire-card", entity: entityId });
  card.hass = hass;
  cards.push(card);
  cardList.append(card);
}

// The real HA would open its details popup here. The preview just logs the request.
document.addEventListener("hass-more-info", (event) => {
  const { entityId } = (event as CustomEvent<{ entityId: string }>).detail;
  logActivity(`Open details: ${entityId}`);
});

document.querySelector("#theme")!.addEventListener("click", () => {
  const root = document.documentElement;
  const isDark =
    root.style.colorScheme === "dark" ||
    (root.style.colorScheme === "" &&
      matchMedia("(prefers-color-scheme: dark)").matches);
  root.style.colorScheme = isDark ? "light" : "dark";
});
