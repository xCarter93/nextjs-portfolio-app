"use client";

import { useSyncExternalStore } from "react";

export const themes = { light: "Day", dark: "Night" } as const;
export const wallpapers = {
  spirograph: "Spirograph",
  rose: "Rose",
  ripple: "Ripple",
} as const;

export const SYSTEM_THEME = "system";
export const DEFAULT_WALLPAPER = "spirograph";

/**
 * Preferences live on <html data-*>, where the CSS reads them and the script in
 * the root layout restores them before first paint.
 */
type Preference = "theme" | "wallpaper";

export function setPreference(name: Preference, value: string | undefined) {
  if (value) {
    document.documentElement.dataset[name] = value;
    localStorage.setItem(name, value);
  } else {
    delete document.documentElement.dataset[name];
    localStorage.removeItem(name);
  }
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true });
  return () => observer.disconnect();
}

export function usePreference(name: Preference) {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset[name],
    () => undefined,
  );
}

export function toggleTheme() {
  const isDark =
    (document.documentElement.dataset.theme ??
      (matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")) === "dark";
  setPreference("theme", isDark ? "light" : "dark");
}
