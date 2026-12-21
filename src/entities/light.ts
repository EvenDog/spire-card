// Controls for lights: on/off, plus brightness for lights that can dim.
import { fade } from "../experience";
import { html, nothing } from "lit";
import type { HassEntity, RenderControls } from "../types";
import { isUnavailable, renderSlider, renderToggle } from "./shared-controls";

/**
 * Returns whether the light can dim. HA lists what a light can do in
 * supported_color_modes. Every mode except "onoff" includes brightness.
 */
function canDim(entity: HassEntity): boolean {
  const modes = entity.attributes.supported_color_modes;
  return Array.isArray(modes) && modes.some((mode) => mode !== "onoff");
}

/**
 * Returns the brightness as a percentage from 1 to 100. HA reports it as 1-255,
 * or leaves it empty when the light is off, which we treat as 1.
 */
function getBrightnessPercent(entity: HassEntity): number {
  const brightness = entity.attributes.brightness;
  if (typeof brightness !== "number") return 1;
  return Math.max(1, Math.round((brightness / 255) * 100));
}

/** Returns an on/off switch, plus a brightness slider if the light can dim. */
export const renderLight: RenderControls = (hass, entity, config, slider) => {
  const isOn = entity.state === "on";
  const brightness = getBrightnessPercent(entity);

  // "condition ? a : b" means "if the condition is true, use a; otherwise, use b".
  // Moving the slider while the light is off turns it on at that brightness.
  return html`
    ${renderToggle(hass, entity, isOn, fade(config))}
    ${canDim(entity)
      ? renderSlider({
          label: "Brightness",
          slider, live: config.live_dimming !== false,
          value: brightness,
          valueText: isOn ? `${brightness}%` : "–",
          min: 1,
          disabled: isUnavailable(entity),
          sendValue: (percent) =>
            hass.callService(
              "light",
              "turn_on",
              { brightness_pct: percent },
              { entity_id: entity.entity_id },
            ),
        })
      : nothing}
  `;
};
