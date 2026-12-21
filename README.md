# Spire Card

Install two dashboard cards for Home Assistant with a single HACS download. Spire Card controls lights, switches and media players. Spire Light Card adds color and white temperature controls when the lamp supports them.

![Spire Card and Spire Light Card with simulated devices](docs/preview.png)

## Install with HACS

1. In HACS, open the three-dot menu and select **Custom repositories**.
2. Add `https://github.com/EvenDog/spire-card` as **Dashboard**. Older HACS versions may call this **Lovelace** or **Plugin**.
3. Find **Spire Card** in HACS and select **Download**. Refresh the dashboard after the download finishes.
4. Edit your dashboard and choose **Add card**. Search for **Spire**. Pick a card and replace its example entity with your own.

In the default UI resource mode, HACS manages the JavaScript resource. If you manage dashboard resources in YAML, add one module using the URL `/hacsfiles/spire-card/spire-card.js`. Both cards share this file.

## Examples

```yaml
type: custom:spire-card
entity: light.desk
```

```yaml
type: custom:spire-light-test
entity: light.bedroom
slider: bottom
```

Use `slider: side` for vertical brightness controls. Tap the color swatch to change color or white temperature.

## Upgrading from the original Spire integration

This is a separate HACS repository. The original Spire v0.3.0 integration loads its own copies of both cards. For a clean standalone test, use a Home Assistant instance without the old integration loaded. Avoid disabling a scheduler that you rely on. Remove stale manual resources pointing to `/local/spire-card.js` or `/local/spire-light-test.js` if present. The two YAML card types are unchanged.

The dashboard controls work on their own. Clock and Timer require the separate Spire scheduler. Installing this card alone does not start, stop or migrate schedules.

## Development

With Node.js 22.12+ run `npm ci`, `npm run build` and `npm test`. The build writes one module to `dist/spire-card.js`. Run `npm run test:browser` with Chrome installed to exercise the built module against simulated entities. Run `npm run dev` for the local preview.

Spire Card is MIT licensed. See [third-party notices](THIRD_PARTY_NOTICES.txt) for Lit.
