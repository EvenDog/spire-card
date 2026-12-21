// The on/off switch and slider shared by different device types.
import { html, type TemplateResult } from "lit";
import type { HassEntity, HomeAssistant } from "../types";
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
): TemplateResult {
  const handleClick = () =>
    hass.callService(
      getDomain(entity.entity_id),
      isOn ? "turn_off" : "turn_on",
      {},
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
  label: string;
  value: number;
  valueText: string;
  min: number;
  disabled: boolean;
  sendValue: (value: number) => Promise<unknown>;
}

/** Returns a labeled percentage slider that sends its value when released. */
export function renderSlider(options: SliderOptions): TemplateResult {
  const { label, value, valueText, min, disabled, sendValue } = options;

  // "async" lets us use "await" to wait for HA's response.
  const handleChange = async (event: Event) => {
    const slider = event.target as HTMLInputElement;
    try {
      await sendValue(slider.valueAsNumber);
    } catch {
      // HA shows the error itself. We just move the slider back.
      slider.value = String(value);
    }
  };

  // ".value" sets the slider's current position. Plain "value" would only set
  // its starting position, so it wouldn't follow later changes from HA.
  return html`
    <label class="slider">
      <span>${label}</span>
      <span>${valueText}</span>
      <input
        type="range"
        min=${min}
        max="100"
        .value=${String(value)}
        ?disabled=${disabled}
        @change=${handleChange}
      />
    </label>
  `;
}
