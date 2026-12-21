// Chooses the controls for an entity based on its domain.
// To support a new device type, create its file and add it to the list below.
import { nothing } from "lit";
import type { RenderControls } from "../types";
import { getDomain } from "./get-domain";
import { renderLight } from "./light";
import { renderMediaPlayer } from "./media-player";
import { renderSwitch } from "./switch";

const controlsByDomain: Record<string, RenderControls | undefined> = {
  light: renderLight,
  media_player: renderMediaPlayer,
  switch: renderSwitch,
};

/** Returns whether this card has controls for the entity's domain. */
export function hasControls(entityId: string): boolean {
  return controlsByDomain[getDomain(entityId)] !== undefined;
}

/** Returns the matching controls, or no controls if we don't support the domain. */
export const renderControls: RenderControls = (hass, entity, config, slider) => {
  const renderForDomain = controlsByDomain[getDomain(entity.entity_id)];
  return renderForDomain ? renderForDomain(hass, entity, config, slider) : nothing;
};
