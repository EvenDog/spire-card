# Spire Card

Install four Home Assistant dashboard cards with a single HACS download. Choose your device and change settings in the visual editor. No YAML required.

| Search for | Choose | Visual settings |
| --- | --- | --- |
| Spire Media Player Card | A speaker, TV or other media player | Display name, device state, track and artist, volume slider |
| Spire Switch Card | A switch or smart plug | Display name and device state |
| Spire Light Card | A light | Display name, brightness slider visibility and position |
| Spire Universal Card | Any entity | Display name and device state, with automatic controls for supported devices |

![Four Spire cards with simulated devices](docs/preview.png)

## Install with HACS

1. In HACS, open the three-dot menu and select **Custom repositories**.
2. Add `https://github.com/EvenDog/spire-card` as **Dashboard**. Older HACS versions may call this **Lovelace** or **Plugin**.
3. Find **Spire Card** in HACS and select **Download**. Refresh the dashboard after the download finishes.
4. Edit your dashboard and choose **Add card**. Search for **Spire**. Pick the card you want.
5. Open **Entity** and search for your device. Check the preview, adjust the switches or dropdowns and select **Save**. To edit later, use the pencil on the card.

Controls depend on the device. Turn on a speaker or TV to see supported playback buttons. The volume slider needs a player that reports its volume and allows setting it. For supported lights, tap the color swatch to change color or white temperature.

### Live controls in 1.2.0

Brightness and volume change as you drag. Live dimming works with the bottom and right-side light sliders. The universal card follows the same settings for lights and media players. In the card editor, turn off **Live dimming** or **Live volume** to send changes only on release. Both are on by default, including on existing cards.

During a drag, Spire sends at most one update every 100 ms and keeps only the latest position while a device responds. Release commits the final position without the normal delay. Device response time can vary. Color and white temperature still update on release.

### Updating from earlier versions

In HACS, open **Spire Card**, update and reload the dashboard. Existing Spire Card instances now use the **Spire Universal Card** editor. Both original card types retain their saved settings. To get the extra media display options, add a **Spire Media Player Card**. If you see only two cards or a code editor, refresh the app and check for an older Spire resource.

In the default UI resource mode, HACS manages the JavaScript resource. If you manage dashboard resources in YAML, add one module using the URL `/hacsfiles/spire-card/spire-card.js`. All four cards share this file.

## Upgrading from the original Spire integration

This is a separate HACS repository. The original Spire v0.3.0 integration loads its own copies of both cards. For a clean standalone test, use a Home Assistant instance without the old integration loaded. Avoid disabling a scheduler that you rely on. Remove stale manual resources pointing to `/local/spire-card.js` or `/local/spire-light-test.js` if present. The two YAML card types are unchanged.

The dashboard controls work on their own. Clock and Timer require the separate Spire scheduler. Installing this card alone does not start, stop or migrate schedules.

## Development

With Node.js 22.12+ run `npm ci`, `npm run build` and `npm test`. The build writes one module to `dist/spire-card.js`. Run `npm run test:browser` with Chrome installed to exercise the built module against simulated entities. Run `npm run dev` for the local preview.

Spire Card is MIT licensed. See [third-party notices](THIRD_PARTY_NOTICES.txt) for Lit.
