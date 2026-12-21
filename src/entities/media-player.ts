// Controls for media players: what's playing, power, playback and volume.
// Players differ, so each control appears only if the player supports it.
import "../media-tools";
import { html, nothing, type TemplateResult } from "lit";
import type { HassEntity, RenderControls } from "../types";
import { isUnavailable, renderSlider, renderToggle } from "./shared-controls";

// HA's number for each feature, from MediaPlayerEntityFeature in HA's source code.
// A player's supported_features is the sum of the features it has.
const FEATURE = {
  pause: 1,
  setVolume: 4,
  previousTrack: 16,
  nextTrack: 32,
  turnOn: 128,
  turnOff: 256,
  play: 16384,
};

// Icon shapes drawn on a 24 x 24 grid. M = move, L = line, H/V = straight line
// across/down, and Z = close the shape.
const ICON = {
  previous: "M19 4 L9 12 L19 20 Z M4 4 H7 V20 H4 Z",
  play: "M7 4 L20 12 L7 20 Z",
  pause: "M6 4 H10 V20 H6 Z M14 4 H18 V20 H14 Z",
  next: "M5 4 L15 12 L5 20 Z M17 4 H20 V20 H17 Z",
};

/**
 * Returns whether the player has a feature. "&" compares the two numbers in
 * binary. The result is 0 only if the feature isn't part of the total.
 */
function supports(entity: HassEntity, feature: number): boolean {
  const total = entity.attributes.supported_features;
  return typeof total === "number" && (total & feature) !== 0;
}

/** Returns the title and artist, leaving out whichever is missing. */
function renderNowPlaying(entity: HassEntity) {
  const { media_title: title, media_artist: artist } = entity.attributes;
  if (!title && !artist) return nothing;

  return html`
    <div class="now-playing">
      ${title ? html`<div>${title}</div>` : nothing}
      ${artist ? html`<div class="state">${artist}</div>` : nothing}
    </div>
  `;
}

/** Returns the media player controls that work in its current state. */
export const renderMediaPlayer: RenderControls = (hass, entity, config, slider) => {
  const isOff = entity.state === "off";
  const disabled = isUnavailable(entity);
  const isOn = !isOff && !disabled;
  const isPlaying = entity.state === "playing" || entity.state === "buffering";
  const volume = entity.attributes.volume_level;

  /** Sends a media player command, such as "media_play", for this entity. */
  const send = (service: string, data: Record<string, unknown> = {}) =>
    hass.callService("media_player", service, data, {
      entity_id: entity.entity_id,
    });

  /** Returns one playback button, or nothing if the player doesn't support it. */
  const renderButton = (
    label: string,
    feature: number,
    icon: string,
    service: string,
  ): TemplateResult | typeof nothing =>
    supports(entity, feature)
      ? html`
          <button
            class="media-button"
            type="button"
            aria-label=${label}
            ?disabled=${disabled}
            @click=${() => send(service)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d=${icon}></path>
            </svg>
          </button>
        `
      : nothing;

  // Turning on and turning off are separate features, and some players have only one.
  const canUsePower = supports(entity, isOn ? FEATURE.turnOff : FEATURE.turnOn);
  const hasPlaybackButtons = supports(
    entity,
    // "|" combines features, so this checks for at least one playback button.
    FEATURE.previousTrack |
      FEATURE.nextTrack |
      (isPlaying ? FEATURE.pause : FEATURE.play),
  );

  const volumeControl = config.show_volume !== false && isOn && supports(entity, FEATURE.setVolume) && typeof volume === "number"
      ? renderSlider({
          label: "Volume",
          slider, live: config.live_volume !== false,
          // HA uses 0 to 1 for volume, while our slider uses 0 to 100.
          value: Math.round(volume * 100),
          valueText: `${Math.round(volume * 100)}%`,
          min: 0,
          disabled,
          sendValue: (percent) =>
            send("volume_set", { volume_level: percent / 100 }),
        })
      : nothing;
  return html`
    ${canUsePower ? renderToggle(hass, entity, isOn) : nothing}
    ${config?.show_now_playing === false ? nothing : renderNowPlaying(entity)}
    ${!isOff && hasPlaybackButtons
      ? html`
          <div class="media-buttons">
            ${renderButton("Previous", FEATURE.previousTrack, ICON.previous, "media_previous_track")}
            ${isPlaying
              ? renderButton("Pause", FEATURE.pause, ICON.pause, "media_pause")
              : renderButton("Play", FEATURE.play, ICON.play, "media_play")}
            ${renderButton("Next", FEATURE.nextTrack, ICON.next, "media_next_track")}
          </div>
        `
      : nothing}
    ${volumeControl!==nothing && config.collapse_volume
      ? html`<details><summary>Volume · ${Math.round(Number(volume)*100)}%</summary>${volumeControl}</details>`
      : volumeControl}
    ${isOn && ((Number(entity.attributes.supported_features)&(8|2048)) ||
      entity.attributes.media_duration || config.remote)
      ? html`<spire-media-tools .entity=${entity} .hass=${hass} .config=${config}></spire-media-tools>` : nothing}
  `;
};
