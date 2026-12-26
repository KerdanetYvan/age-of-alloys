"use client";

import { useSyncExternalStore } from "react";

// The version the reader chose, kept in the browser (localStorage) so that the pages without a version
// in their address (resources, legal) can follow the choice made on the other pages.
const CLE = "aoa-version";
const EVENEMENT = "aoa-version-change";

function abonner(rappel: () => void) {
  window.addEventListener("storage", rappel);
  window.addEventListener(EVENEMENT, rappel);
  return () => {
    window.removeEventListener("storage", rappel);
    window.removeEventListener(EVENEMENT, rappel);
  };
}

function lire(): string | null {
  try {
    return localStorage.getItem(CLE);
  } catch {
    return null; // storage blocked by the browser: the choice is simply not kept
  }
}

// null on the server and during the first render: the page then shows the version of its address.
export function useVersionChoisie(): string | null {
  return useSyncExternalStore(abonner, lire, () => null);
}

export function memoriserVersion(version: string) {
  if (lire() === version) return;
  try {
    localStorage.setItem(CLE, version);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENEMENT));
}
