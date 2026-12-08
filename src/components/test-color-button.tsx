"use client";

import { useEffect, useState } from "react";

import styles from "./test-color-button.module.css";
import "./test-color-theme.css";

/* Set 1 is the midnight navy (moved up from Set 4); the root layout renders it on load. */
type TestSet = { label: number; colorId: number | null; hue?: number; chroma?: number; note?: string };
const sets: readonly TestSet[] = [
  { label: 1, colorId: 3, hue: 225, chroma: 0.72 }, // midnight navy (was Set 4)
  { label: 2, colorId: 2, hue: 214, chroma: 0.95 }, // deep blue (was Set 5)
];

/* Backup: the former Set 1 and Set 2, out of the rotation. To bring one back, copy its
   line into `sets` above.
  { label: 1, colorId: null, note: "After Edit" }, // finished primary blue (no data-test-color)
  { label: 2, colorId: 4, hue: 328, chroma: 1.3, note: "Purple" }, // purple-pink; its colours live in
     test-color-theme.css (html[data-test-color="4"]) and home.module.css (Set 2 paper tint)
*/

// Set 1 follows the supplied midnight-blue reference. Apply these tokens directly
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

// Outlives the header, which unmounts on the login and admin pages.
// Starts on Set 1, the midnight navy the layout renders on load.
let current = 0;

/** Temporary: tries out site colours. Remove before launch. */
export function TestColorButton() {
  const [index, setIndex] = useState(current);

  function showNext() {
    current = (index + 1) % sets.length;
    const root = document.documentElement;
    for (const property of Object.keys(set3Colors)) {
      root.style.removeProperty(property);
    }
    root.style.removeProperty("--test-hue");
    root.style.removeProperty("--test-chroma");
    delete root.dataset.testColor;
    const set = sets[current];
    if (set) {
      if (set.colorId !== null) {
        if (set.hue !== undefined) root.style.setProperty("--test-hue", String(set.hue));
        if (set.chroma !== undefined) root.style.setProperty("--test-chroma", String(set.chroma));
        root.dataset.testColor = String(set.colorId);
        if (set.colorId === 3) {
          for (const [property, value] of Object.entries(set3Colors)) {
            root.style.setProperty(property, value);
          }
        }
      }
    }
    setIndex(current);
  }

  return (
    <button type="button" className={styles.button} onClick={showNext}>
      <span className={styles.swatch} aria-hidden="true" />
      <span className={styles.text}>
        <span aria-live="polite">Change color: Set {sets[index].label}</span>
        <em>{sets[index].note ?? "For testing only"}</em>
      </span>
    </button>
  );
}

let beforeEditActive = false;

/** Switches the comparison layout independently from the selected color set. */
export function BeforeEditButton() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    beforeEditActive = document.documentElement.dataset.testLayout === "before";
    setActive(beforeEditActive);
  }, []);

  function toggleBeforeEdit() {
    beforeEditActive = !beforeEditActive;
    const root = document.documentElement;
    if (beforeEditActive) root.dataset.testLayout = "before";
    else delete root.dataset.testLayout;
    setActive(beforeEditActive);
  }

  return (
    <button
      type="button"
      className={styles.beforeButton}
      aria-pressed={active}
      aria-label={`Current: ${active ? "Before Edit" : "After Edit"}. Click to view ${active ? "After Edit" : "Before Edit"}.`}
      onClick={toggleBeforeEdit}
    >
      <span className={styles.beforeStatus} aria-live="polite">
        Current: {active ? "Before Edit" : "After Edit"}
      </span>
      <span className={styles.beforeAction}>
        Click to view {active ? "After Edit" : "Before Edit"}
      </span>
    </button>
  );
}
