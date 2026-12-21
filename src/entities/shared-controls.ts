// The on/off switch and slider shared by different device types.
import { html, type TemplateResult } from "lit";
import type { HassEntity, HomeAssistant } from "../types";
import type { LiveSlider } from "../live-slider";
import { getDomain } from "./get-domain";

/** Returns whether HA has lost contact with the device. */
export function isUnavailable(entity: HassEntity): boolean {
  return entity.state === "unavailable";
}

/**
 * Returns an on/off switch. Clicking it only sends a command. The switch moves
 * after HA reports the new state, so it always matches the device.
 */
export function renderToggle(
  hass: HomeAssistant,
  entity: HassEntity,
  isOn: boolean,
  data: Record<string,unknown> = {},
): TemplateResult {
  const handleClick = () =>
    hass.callService(
      getDomain(entity.entity_id),
      isOn ? "turn_off" : "turn_on",
      data,
      { entity_id: entity.entity_id },
    );

  // In Lit, "@click" runs a function on click, and "?disabled" adds or removes
  // the disabled attribute. "role" and "aria-" describe the switch to screen readers.
  return html`
    <button
      class="toggle"
      type="button"
      role="switch"
      aria-checked=${isOn ? "true" : "false"}
      aria-label="Power"
      ?disabled=${isUnavailable(entity)}
      @click=${handleClick}
    ></button>
  `;
}

interface SliderOptions {
  slider: LiveSlider;
  live: boolean;
  label: string;
  value: number;
  valueText: string;
  min: number;
  disabled: boolean;
  sendValue: (value: number) => Promise<unknown>;
}

export function renderSlider(options: SliderOptions): TemplateResult {
  const { label, value, valueText, min, disabled, sendValue, slider, live } = options;
  const percent = (event: Event) => (event.target as HTMLInputElement).valueAsNumber;
  return html`
    <label class="slider">
      <span>${label}</span>
      <span>${slider.value === undefined ? valueText : slider.value + "%"}</span>
      <input
        type="range"
        aria-label=${label}
        min=${min}
        max="100"
        .value=${String(slider.value ?? value)}
        ?disabled=${disabled}
        @input=${(e: Event) => slider.input(percent(e), sendValue, live)}
        @pointercancel=${() => slider.cancel()}
        @change=${(e: Event) => slider.commit(percent(e), sendValue)}
      />
    </label>
  `;
}
