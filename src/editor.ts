import type { HomeAssistant } from "./types";

export type Domain = "media_player" | "switch" | "light";

const labels: Record<string, string> = {
  entity: "Entity",
  name: "Display name",
  live_dimming: "Live dimming",
  live_volume: "Live volume",
  show_state: "Show device state",
  show_now_playing: "Show track and artist",
  show_volume: "Show volume slider",
  slider: "Brightness slider position",
  show_brightness: "Show brightness slider",
};

const toggle = (name: string) => ({name, default: true, selector: {boolean: {}}});

// Home Assistant owns the form, config updates and the live card preview.
export function cardForm(domain?: Domain) {
  const entity = domain ? {filter: {domain}} : {};
  return {
    schema: [
      {name: "entity", required: true, selector: {entity}},
      {name: "name", selector: {text: {}}},
      ...(domain === "light" ? [
        toggle("show_brightness"),
        {name: "slider", default: "bottom", selector: {select: {
          mode: "dropdown", options: [
            {value: "bottom", label: "Bottom"},
            {value: "side", label: "Right side"},
          ],
        }}},
      ] : [toggle("show_state")]),
      ...(domain === "media_player" ? [toggle("show_now_playing"), toggle("show_volume")] : []),
      ...(!domain || domain === "light" ? [toggle("live_dimming")] : []),
      ...(!domain || domain === "media_player" ? [toggle("live_volume")] : []),
    ],
    computeLabel: ({name}: {name: string}) => labels[name],
    computeHelper: ({name}: {name: string}) =>
      name === "name" ? "Leave blank to use the entity name." : undefined,
  };
}

export function matchesDomain(id: string, domain: Domain) {
  return id.startsWith(domain + ".") && id !== "light.all";
}

export function registerCard(
  type: string, card: CustomElementConstructor, name: string, description: string, domain?: Domain,
) {
  if (customElements.get(type)) return;
  customElements.define(type, card);
  if (typeof window === "undefined") return;
  window.customCards ??= [];
  window.customCards.push({
    type, name, description, preview: true,
    getEntitySuggestion: (_hass: HomeAssistant, entity: string) =>
      domain && matchesDomain(entity, domain) ? {config: {type: "custom:" + type, entity}} : null,
  });
}
