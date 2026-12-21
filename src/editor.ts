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
      ...(!domain || domain==="light" ? [
        flag("dynamic_background","Light color background",true),
        scale("transition","Power fade (seconds)",10,0,0.5),
      ]:[]),
      ...(domain==="light" ? [flag("live_color","Live color and temperature",true)]:[]),
      ...(!domain || domain==="media_player" ? [
        flag("show_artwork","Album artwork",true),
        flag("show_progress","Playback progress",true),
        flag("collapse_volume","Collapse volume slider"),
        flag("sources","Source selector",true),
        textField("favorite_apps","Favorite sources or apps (comma-separated names)"),
        field("remote","Directional remote","remote"),
        textField("commands","Remote commands (up, down, left, right, OK, back, home)"),
      ]:[]),
      ...appearance(domain),
    ],
    computeLabel: ({name,label}: {name: string;label?:string}) => label ?? labels[name],
    computeHelper: ({name}: {name: string}) =>
      name === "icon" ? "Shown large and faint behind the card. Clear it to use the "+(domain==="light"?"light":"entity")+"’s own icon." :
      name === "height" ? heightHelp :
      name === "name" ? "Leave blank to use the entity name." :
      name === "timer" ? "Without the Spire integration, keep this card open for timers." :
      name === "commands" ? "Defaults to Android TV commands. Leave blank for Android TV." :
      name === "favorite_apps" ? "Use the exact names in the player’s source list." : undefined,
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

export function menu(name:string, label:string, value:string, choices:string[][]) {
  return {name,label,default:value,selector:{select:{mode:"dropdown",
    options:choices.map(([value,label])=>({value,label}))}}};
}
export const flag = (name:string,label:string,value=false) =>
  ({name,label,default:value,selector:{boolean:{}}});
export const field = (name:string,label:string,domain:string) =>
  ({name,label,selector:{entity:{filter:{domain}}}});
export const textField = (name:string,label:string) => ({name,label,selector:{text:{}}});
export const scale = (name:string,label:string,max:number,value:number,step=1) =>
  ({name,label,default:value,selector:{number:{min:0,max,step,mode:"slider"}}});

export const heightHelp = "0 lets the layout decide. A card never gets shorter than its contents, so choose Mini for the slimmest card.";

export function appearance(domain?:Domain | "room") {
  const actions = [["details","More info"], ["none","Do nothing"]];
  if (domain === "room") actions.unshift(["expand","Expand or collapse"]);
  else actions.push(["toggle","Toggle power"]);
  if (!domain || domain === "light") actions.push(["full","Full brightness"]);
  if (!domain || domain === "media_player") actions.push(["play","Play or pause"]);
  return [
    menu("layout","Layout","standard",[["mini","Mini"],["compact","Compact"],["standard","Standard"],["expanded","Expanded"]]),
    scale("height","Minimum card height (px)",400,0),
    {name:"icon",label:"Background icon",selector:{icon:{}},
      ...(domain==="light"?{context:{icon_entity:"entity"}}:{})},
    {name:"accent",label:"Accent color",selector:{color_rgb:{}}},
    scale("radius","Corner radius (px)",40,18),
    scale("transparency","Background transparency (%)",100,0),
    flag("show_changed","Show last change"),
    flag("haptics","Haptic feedback"),
    flag("timer","Show countdown timer"),
    menu("tap","Tap name",domain==="room"?"expand":"details",actions),
    menu("double_tap","Double-tap name",domain==="light"?"full":"none",actions),
    menu("hold","Hold name","none",actions),
  ];
}
