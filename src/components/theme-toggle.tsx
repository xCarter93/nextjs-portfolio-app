"use client";

export const THEME_KEY = "theme";

export function toggleTheme() {
  const isDark =
    getComputedStyle(document.documentElement).colorScheme === "dark" ||
    (!document.documentElement.style.colorScheme &&
      matchMedia("(prefers-color-scheme: dark)").matches);
  const next = isDark ? "light" : "dark";
  document.documentElement.style.colorScheme = next;
  localStorage.setItem(THEME_KEY, next);
}
