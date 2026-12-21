# Spire Card

Install five Home Assistant dashboard cards with a single HACS download. Choose your device and change settings in the visual editor. No YAML required.

| Search for | Choose | Visual settings |
| --- | --- | --- |
| Spire Room Card | A set of lights, a fan, a player and sensors | Room name, devices, temperature, occupancy and timer target |
| Spire Media Player Card | A speaker, TV or other media player | Display name, device state, track and artist, volume slider |
| Spire Switch Card | A switch or smart plug | Display name and device state |
| Spire Light Card | A light | Display name, brightness slider visibility and position |
| Spire Universal Card | Any entity | Display name and device state, with automatic controls for supported devices |

![Five Spire cards with simulated devices](docs/preview.png)

## Install with HACS

1. In HACS, open the three-dot menu and select **Custom repositories**.
2. Add `https://github.com/EvenDog/spire-card` as **Dashboard**. Older HACS versions may call this **Lovelace** or **Plugin**.
3. Find **Spire Card** in HACS and select **Download**. Refresh the dashboard after the download finishes.
4. Edit your dashboard and choose **Add card**. Search for **Spire**. Pick the card you want.
5. Open **Entity** and search for your device. On the Room Card choose the individual devices you want. Check the preview, adjust the switches or dropdowns and select **Save**. To edit later, use the pencil on the card.

Controls depend on the device. Turn on a speaker or TV to see supported playback buttons. The volume slider needs a player that reports its volume and allows setting it. For supported lights, tap the color swatch to change color or white temperature.

## Using the cards

**Room** — Select lights, a fan, a media player, a temperature sensor and an occupancy sensor. Each is optional. Tap the room name or the plus to reveal device controls. Tap a device name for details. Expanded layout opens the room by default.

**Background icon** — Every card draws a large, faint copy of its icon behind the text, and no longer shows a small icon beside the name. Edit a card and open **Background icon**. Search for `floor-lamp` and select `mdi:floor-lamp`, then save. Clear the field to follow the entity’s Home Assistant icon. The Light Card’s round power button always shows a bulb. Media players show album artwork instead while it loads successfully, and the Room Card shows a background icon only when you choose one.

**Lighting** — On Spire Light Card, double-tap the light name or brightness readout for full brightness. Hold the power button while the lamp is on to dim, then release to stop. Tap the color dot for color and white controls. Select **Save color** to store up to eight hue and saturation combinations per light in this browser. Tap a favorite to apply it or its × to remove it. Hold any color dot for half a second, built-in or saved, to replace it with the light’s current color. Saved and replaced colors stay on this device. Use **Power fade** for gradual on/off changes on lights that support transitions. Zero uses the device default.

**Media** — Artwork and playback progress use the player’s reported metadata. Drag the progress bar to seek on compatible players. Mute and source controls appear when supported. Enter exact source names separated by commas in **Favorite sources or apps** to create shortcuts, for example `Netflix, Plex`. Only apps in the player’s source list appear. Enable **Collapse volume slider** to open the slider on demand.

**Remote** — Choose a Home Assistant remote entity in the media player editor to enable the expandable directional pad. The default commands are `DPAD_UP, DPAD_DOWN, DPAD_LEFT, DPAD_RIGHT, DPAD_CENTER, BACK, HOME`. If your remote uses different names, enter them in that order in **Remote commands**. Test one command at a time.

**Live controls** — Brightness, color, temperature and volume update while dragging. The editor lets you switch back to release-only updates. Live sliders send at most one intermediate command every 100 ms and commit the final position on release.

**Appearance and actions** — Pick Mini, Compact, Standard or Expanded. Mini is the slimmest: on Spire Light Card it is a single row with the power button, name, brightness readout, color dot and brightness bar. **Minimum card height** makes any layout taller; a card never gets shorter than its contents. Adjust the icon, accent, corner radius, transparency and last-change timestamp. Set tap, double-tap and hold actions on the name area independently of the power button. Haptic feedback uses the browser vibration API on supported devices.

### Countdowns

Enable **Show countdown timer**. On the Room Card select the countdown device too. Standalone timers turn off the selected device after 1–1440 minutes. **Keep the card open and the screen awake.** Closing, reloading or removing the card cancels its timer. A suspended browser can delay or miss the action. For reliable background timing use a Home Assistant automation or the separate Spire scheduler. A media player must report support for turning off.

### Updating from earlier versions

In HACS, open **Spire Card**, update and reload the dashboard. Existing Spire Card instances now use the **Spire Universal Card** editor. Both original card types retain their saved settings. To get the extra media display options, add a **Spire Media Player Card**. If you see only two cards or a code editor, refresh the app and check for an older Spire resource.

In the default UI resource mode, HACS manages the JavaScript resource. If you manage dashboard resources in YAML, add one module using the URL `/hacsfiles/spire-card/spire-card.js`. All five cards share this file.

## Upgrading from the original Spire integration

This is a separate HACS repository. The original Spire v0.3.0 integration loads its own copies of both cards. For a clean standalone test, use a Home Assistant instance without the old integration loaded. Avoid disabling a scheduler that you rely on. Remove stale manual resources pointing to `/local/spire-card.js` or `/local/spire-light-test.js` if present. The two YAML card types are unchanged.

The dashboard controls work on their own. Clock and persistent timers require the separate Spire scheduler. Installing this card alone does not start, stop or migrate schedules.

## Development

With Node.js 22.12+ run `npm ci`, `npm run build` and `npm test`. The build writes one module to `dist/spire-card.js`. Run `npm run test:browser` with Chrome installed to exercise the built module against simulated entities. Run `npm run dev` for the local preview.

Spire Card is MIT licensed. See [third-party notices](THIRD_PARTY_NOTICES.txt) for Lit.
