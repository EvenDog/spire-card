// Fake devices for the preview, including unusual cases we want to test.
import type { HassEntity } from "../src/types";

/** Creates a fake entity. */
function fakeEntity(
  entity_id: string,
  state: string,
  attributes: Record<string, unknown>,
): HassEntity {
  return { entity_id, state, attributes };
}

// supported_features adds up HA's feature numbers (see entities/media-player.ts):
// pause 1 + volume 4 + previous 16 + next 32 + turn on 128 + turn off 256 + play 16384
const ALL_PLAYER_FEATURES = 1 + 4 + 16 + 32 + 128 + 256 + 16384;

export const fakeEntities: HassEntity[] = [
  fakeEntity("light.desk_lamp", "on", {
    friendly_name: "Desk lamp",
    supported_color_modes: ["brightness"],
    brightness: 128,
  }),
  fakeEntity("light.color_lamp", "off", {
    friendly_name: "Color lamp (starts off)",
    supported_color_modes: ["color_temp", "hs"],
    brightness: null,
  }),
  fakeEntity("light.closet", "off", {
    friendly_name: "Closet (can't dim)",
    supported_color_modes: ["onoff"],
  }),
  fakeEntity("light.faulty", "on", {
    friendly_name: "Faulty lamp (commands fail)",
    supported_color_modes: ["brightness"],
    brightness: 77,
  }),
  fakeEntity("light.porch", "unavailable", {
    friendly_name: "Porch (unavailable)",
    supported_color_modes: ["brightness"],
  }),
  fakeEntity("switch.fan", "off", { friendly_name: "Fan" }),
  fakeEntity("media_player.speaker", "playing", {
    friendly_name: "Speaker (all controls)",
    supported_features: ALL_PLAYER_FEATURES,
    media_title: "A made-up song with quite a long title to test wrapping",
    media_artist: "The Placeholders",
    volume_level: 0.4,
  }),
  fakeEntity("media_player.radio", "paused", {
    friendly_name: "Radio (play/pause only)",
    supported_features: 1 + 16384,
    media_title: "Example FM",
    volume_level: 0.5,
  }),
  fakeEntity("media_player.tv", "off", {
    friendly_name: "TV (starts off)",
    supported_features: ALL_PLAYER_FEATURES,
  }),
  fakeEntity("media_player.kitchen", "unavailable", {
    friendly_name: "Kitchen speaker (unavailable)",
    supported_features: ALL_PLAYER_FEATURES,
  }),
  fakeEntity("sensor.outdoor", "48", {
    friendly_name: "Outdoor temperature",
    unit_of_measurement: "°F",
  }),
];
