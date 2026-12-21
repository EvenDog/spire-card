// Describes the Home Assistant (HA) data this card uses.
// An "interface" lists what an object contains so TypeScript can catch mistakes.
// Interfaces are only used for checking and don't appear in the finished file.
import type { LiveSlider } from "./live-slider";
import type { nothing, TemplateResult } from "lit";

/** One entity's current state, such as a light or sensor. */
export interface HassEntity {
  last_changed?: string;
  entity_id: string;
  state: string;
  // Attributes differ by device. "unknown" makes us check a value before using it.
  attributes: Record<string, unknown>;
}

/** The parts of HA's "hass" object that we use. The real object has many more. */
export interface HomeAssistant {
  config?: { time_zone: string; components: string[] };
  connection?: {
    subscribeMessage<T>(callback: (value: T) => void, message: object): Promise<() => void>;
  };
  callWS?(message: object): Promise<unknown>;
  /** The active theme. darkMode is true when HA is showing a dark theme. */
  themes?: { darkMode?: boolean };
  states: Record<string, HassEntity | undefined>;

  /**
   * Sends a command to HA. It returns a "promise", which is a result that
   * arrives later: it succeeds if HA accepts the command and fails if not.
   */
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
    target?: { entity_id: string },
  ): Promise<unknown>;

  /** Returns a readable state, including its unit and the user's language. */
  formatEntityState(entity: HassEntity): string;
}

/** Settings shared by the visual editor and saved dashboard cards. */
export interface SpireCardConfig extends Appearance {
  live_color?: boolean;
  show_artwork?: boolean;
  show_progress?: boolean;
  sources?: boolean;
  favorite_apps?: string;
  remote?: string;
  commands?: string;
  collapse_volume?: boolean;
  type: string;
  entity: string;
  name?: string;
  live_dimming?: boolean;
  live_volume?: boolean;
  show_state?: boolean;
  show_volume?: boolean;
  show_now_playing?: boolean;
  show_brightness?: boolean;
  slider?: "side" | "bottom";
}

/** How a card describes itself in HA's card picker. */
interface CustomCardEntry {
  type: string;
  name: string;
  description: string;
  preview: boolean;
  getEntitySuggestion?: (hass: HomeAssistant, id: string) => {config: SpireCardConfig} | null;
}

// Tells TypeScript about the list HA adds to "window", the browser's shared
// object. The "?" means the list might not exist yet.
declare global {
  interface Window {
    customCards?: CustomCardEntry[];
  }
}

/**
 * A function that returns the controls for one kind of device.
 * Each device file exports one. "nothing" is Lit's way to show no content.
 */
export type RenderControls = (
  hass: HomeAssistant,
  entity: HassEntity,
  config: SpireCardConfig,
  slider: LiveSlider,
) => TemplateResult | typeof nothing;

export type Shortcut = "details" | "toggle" | "full" | "play" | "none" | "expand";
export interface Appearance {
  layout?: "mini" | "compact" | "standard" | "expanded";
  /** The shortest the card may be, in pixels. 0 or missing lets the layout decide. */
  height?: number;
  icon?: string;
  accent?: number[];
  radius?: number;
  transparency?: number;
  show_changed?: boolean;
  haptics?: boolean;
  timer?: boolean;
  tap?: Shortcut;
  double_tap?: Shortcut;
  hold?: Shortcut;
  transition?: number;
  dynamic_background?: boolean;
}
