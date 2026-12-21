// Controls for switches: on/off.
import type { RenderControls } from "../types";
import { renderToggle } from "./shared-controls";

/** Returns an on/off switch. */
export const renderSwitch: RenderControls = (hass, entity) =>
  renderToggle(hass, entity, entity.state === "on");
