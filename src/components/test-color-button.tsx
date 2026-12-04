"use client";

import { useState } from "react";

import styles from "./test-color-button.module.css";
import "./test-color-theme.css";

/* Hue and colour strength; test-color-theme.css derives every shade from these.
   The position is the number people see: Set 1 is the site's own blue,
   then the sets follow the colour wheel, with grey last. */
const sets: readonly ({ hue: number; chroma: number } | null)[] = [
  null,
  { hue: 260, chroma: 1 }, // navy
  { hue: 283, chroma: 1.35 }, // indigo
  { hue: 322, chroma: 1.05 }, // plum
  { hue: 2, chroma: 1.1 }, // rose
  { hue: 45, chroma: 0.9 }, // copper
  { hue: 112, chroma: 0.8 }, // olive
  { hue: 160, chroma: 0.9 }, // emerald
  { hue: 205, chroma: 0.95 }, // teal
  { hue: 260, chroma: 0.12 }, // graphite
];

// Outlives the header, which unmounts on the login and admin pages.
let current = 0;

/** Temporary: tries out site colours. Remove before launch. */
export function TestColorButton() {
  const [index, setIndex] = useState(current);

  function showNext() {
    current = (index + 1) % sets.length;
    const root = document.documentElement;
    const set = sets[current];
    if (set) {
      root.style.setProperty("--test-hue", String(set.hue));
      root.style.setProperty("--test-chroma", String(set.chroma));
      root.dataset.testColor = String(current + 1);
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
