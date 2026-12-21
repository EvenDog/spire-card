// The card's styles. Names starting with "--" are Home Assistant theme colors,
// so the card follows the user's theme. Lit applies these styles only to this card.
import { css } from "lit";

export const cardStyles = css`
  /* Two columns: the name and state on the left, the on/off switch on the right. */
  .content {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 16px;
    align-items: center;
    padding: 16px;
    color: var(--primary-text-color);
  }

  /* By default, each item fills its own row. .header and .toggle override this. */
  .content > * {
    grid-column: 1 / -1;
  }

  /* The name and state are a button, but look like ordinary text. */
  .content > .header {
    grid-column: 1;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
  }

  /* Puts the name and state on separate lines. */
  .header > span {
    display: block;
  }

  .name {
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  .state {
    color: var(--secondary-text-color);
  }

  /* The switch: the button is the track, and ::before draws the round knob. */
  .content > .toggle {
    grid-column: 2;
    grid-row: 1;
    width: 48px;
    height: 28px;
    padding: 3px;
    border: 1px solid var(--secondary-text-color);
    border-radius: 14px;
    background: var(--divider-color);
  }

  .toggle::before {
    content: "";
    display: block;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--secondary-text-color);
    transition: transform 150ms;
  }

  .toggle[aria-checked="true"] {
    border-color: var(--primary-color);
    background: var(--primary-color);
  }

  .toggle[aria-checked="true"]::before {
    background: var(--text-primary-color);
    transform: translateX(20px);
  }

  .slider {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4px;
    font-size: 14px;
  }

  .slider input {
    grid-column: 1 / -1;
    width: 100%;
    height: 28px;
    margin: 0;
    accent-color: var(--primary-color);
  }

  .now-playing {
    overflow-wrap: anywhere;
  }

  .media-buttons {
    display: flex;
    justify-content: center;
    gap: 8px;
  }

  /* Buttons are 44px wide but can shrink on narrow cards, and stay round. */
  .media-button {
    flex: 0 1 44px;
    min-width: 0;
    aspect-ratio: 1;
    padding: 10px;
    border: none;
    border-radius: 50%;
    background: var(--divider-color);
    color: var(--primary-text-color);
  }

  /* "currentColor" gives the icon the same color as the button's text. */
  .media-button svg {
    display: block;
    fill: currentColor;
  }

  button,
  input {
    cursor: pointer;
  }

  button:disabled,
  input:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Shows which control is selected when someone uses a keyboard. */
  button:focus-visible,
  input:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .message {
    padding: 16px;
    color: var(--error-color);
    overflow-wrap: anywhere;
  }
`;
