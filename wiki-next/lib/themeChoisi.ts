"use client";

import { useSyncExternalStore } from "react";
import { CLE_THEME as CLE, SYSTEME_SOMBRE } from "./scriptTheme";

// The theme the reader chose, kept in the browser (localStorage). "auto" follows the system. The page itself only
// knows the theme that is shown: the attribute `data-theme="sombre"` on <html>, absent for the light theme.
export const THEMES_CHOISIS = ["clair", "sombre", "auto"] as const;
export type ThemeChoisi = (typeof THEMES_CHOISIS)[number];

const EVENEMENT = "aoa-theme-change";

function abonner(rappel: () => void) {
  window.addEventListener("storage", rappel);
  window.addEventListener(EVENEMENT, rappel);
  return () => {
    window.removeEventListener("storage", rappel);
    window.removeEventListener(EVENEMENT, rappel);
  };
}

function lire(): ThemeChoisi {
  try {
    const valeur = localStorage.getItem(CLE);
    return THEMES_CHOISIS.find((t) => t === valeur) ?? "auto";
  } catch {
    return "auto"; // storage blocked by the browser: the choice is simply not kept
  }
}

// "auto" on the server and during the first render, like the language.
export function useThemeChoisi(): ThemeChoisi {
  return useSyncExternalStore(abonner, lire, () => "auto");
}

// Puts the attribute that matches the choice (and, for "auto", the preference of the system).
export function appliquerTheme() {
  const choisi = lire();
  const sombre = choisi === "sombre" || (choisi === "auto" && window.matchMedia(SYSTEME_SOMBRE).matches);
  if (sombre) document.documentElement.dataset.theme = "sombre";
  else delete document.documentElement.dataset.theme;
}

export function memoriserTheme(theme: ThemeChoisi) {
  try {
    localStorage.setItem(CLE, theme);
  } catch {
    // the choice is applied for this visit only
  }
  appliquerTheme();
  window.dispatchEvent(new Event(EVENEMENT));
}
