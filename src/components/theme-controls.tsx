"use client";

import { useRef, useState, type MouseEvent } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { usePreferences } from "./preferences";
import { transitionTheme } from "./theme-transition";
import styles from "./home.module.css";

export function ThemeToggle() {
  const { resolved, reduced, paused, update } = usePreferences();
  const switching = useRef(false);
  const [busy, setBusy] = useState(false);
  const dark = resolved === "dark";
  const label = dark ? "Switch to light theme" : "Switch to dark theme";

  async function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (switching.current) return;
    switching.current = true;
    setBusy(true);
    const bounds = event.currentTarget.getBoundingClientRect();
    const origin = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
    try {
      await transitionTheme(dark ? "light" : "dark", () => update("theme", dark ? "light" : "dark"), !reduced && !paused, origin);
    } finally {
      switching.current = false;
      setBusy(false);
    }
  }

  return <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode"
    aria-disabled={busy} title={label} onClick={toggle}
    className={`${styles.iconButton} ${styles.themeToggle}`}>
    <span className={styles.themeGlyph} key={resolved}>
      {dark ? <SunIcon size={20} weight="regular" aria-hidden="true"/> : <MoonIcon size={20} weight="regular" aria-hidden="true"/>}
    </span>
  </button>;
}
