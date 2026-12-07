"use client";

import { useState } from "react";

import styles from "./test-color-button.module.css";
import "./test-color-theme.css";

/* Button order: the midnight navy look first, then the original blue, deep blue and sky blue.
   `id` is the data-test-color value the CSS targets, so it stays as it was even though the
   button numbers changed (the midnight navy look is still data-test-color="3"). */
// Every set shares the white-page layout (hero grid, white sections, dark "Three steps" dome):
// the root layout renders <html data-pattern="paper"> and home.module.css targets that.
type TestSet = { id: number; hue: number; chroma: number } | null;
const sets: readonly TestSet[] = [
  { id: 3, hue: 225, chroma: 0.72 }, // midnight navy (default)
  null, // original blue
  { id: 2, hue: 214, chroma: 0.95 }, // deep blue
  { id: 4, hue: 205, chroma: 0.98 }, // bright sky blue
];

// Set 3 follows the supplied midnight-blue reference. Apply these tokens directly
// on the root when selected so every section and shared site surface picks them up.
const set3Colors = {
  "--deep": "#0b1225",
  "--base": "#172947",
  "--glow": "#3b5885",
  "--navy-main": "#142746",
  "--navy-light": "#20385f",
  "--cyan": "#9bcaff",
  "--test-band-dark": "#0b1830",
  "--test-band-mid": "#142746",
  "--test-band-surface": "#1b3154",
  "--test-band-light": "#263f68",
  "--test-band-deep": "#081326",
} as const;

const set4Colors = {
  "--deep": "#10345a",
  "--base": "#1b5990",
  "--glow": "#79c9ff",
  "--navy-main": "#174b76",
  "--navy-light": "#2a6fa7",
  "--cyan": "#bdeeff",
  "--test-band-dark": "#123c63",
  "--test-band-mid": "#1a5783",
  "--test-band-surface": "#22679b",
  "--test-band-light": "#327eaf",
  "--test-band-deep": "#0c2b4a",
} as const;

// Outlives the header, which unmounts on the login and admin pages.
// Starts on Set 1 (midnight navy); the root layout renders <html data-test-color="3"> to match.
let current = 0;

/** Temporary: tries out site colours. Remove before launch. */
export function TestColorButton() {
  const [index, setIndex] = useState(current);

  function showNext() {
    current = (index + 1) % sets.length;
    const root = document.documentElement;
    for (const property of [...Object.keys(set3Colors), ...Object.keys(set4Colors)]) {
      root.style.removeProperty(property);
    }
    const set = sets[current];
    if (set) {
      root.style.setProperty("--test-hue", String(set.hue));
      root.style.setProperty("--test-chroma", String(set.chroma));
      root.dataset.testColor = String(set.id);
      if (set.id === 3) {
        for (const [property, value] of Object.entries(set3Colors)) {
          root.style.setProperty(property, value);
        }
      } else if (set.id === 4) {
        for (const [property, value] of Object.entries(set4Colors)) {
          root.style.setProperty(property, value);
        }
      }
    } else {
      delete root.dataset.testColor;
    }
    setIndex(current);
  }

  return (
    <button type="button" className={styles.button} onClick={showNext}>
      <span className={styles.swatch} aria-hidden="true" />
      <span className={styles.text}>
        <span aria-live="polite">Change color: Set {index + 1}</span>
        <em>For testing only</em>
      </span>
    </button>
  );
}
