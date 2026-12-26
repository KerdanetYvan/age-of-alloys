"use client";

import { useSyncExternalStore } from "react";

// The language the reader chose, kept in the browser (localStorage). French is the language of the wiki, the
// others are translated automatically.
export const LANGUES_CHOISIES = ["fr", "en", "es", "de"] as const;
export type LangueChoisie = (typeof LANGUES_CHOISIES)[number];

const CLE = "aoa-langue";
const EVENEMENT = "aoa-langue-change";

function abonner(rappel: () => void) {
  window.addEventListener("storage", rappel);
  window.addEventListener(EVENEMENT, rappel);
  return () => {
    window.removeEventListener("storage", rappel);
    window.removeEventListener(EVENEMENT, rappel);
  };
}

function lire(): LangueChoisie {
  try {
    const valeur = localStorage.getItem(CLE);
    return LANGUES_CHOISIES.find((l) => l === valeur) ?? "fr";
  } catch {
    return "fr"; // storage blocked by the browser: the choice is simply not kept
  }
}

// "fr" on the server and during the first render: the page is always sent in French.
export function useLangueChoisie(): LangueChoisie {
  return useSyncExternalStore(abonner, lire, () => "fr");
}

export function memoriserLangue(langue: LangueChoisie) {
  if (lire() === langue) return;
  try {
    localStorage.setItem(CLE, langue);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENEMENT));
}

// What the translation is doing, for the settings panel.
export type EtatTraduction = "repos" | "en-cours" | "indisponible";

let etat: EtatTraduction = "repos";
const abonnes = new Set<() => void>();

export function definirEtatTraduction(nouveau: EtatTraduction) {
  if (etat === nouveau) return;
  etat = nouveau;
  abonnes.forEach((rappel) => rappel());
}

export function useEtatTraduction(): EtatTraduction {
  return useSyncExternalStore(
    (rappel) => {
      abonnes.add(rappel);
      return () => abonnes.delete(rappel);
    },
    () => etat,
    () => "repos",
  );
}
