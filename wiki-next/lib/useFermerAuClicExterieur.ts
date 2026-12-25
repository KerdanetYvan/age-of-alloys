import { useEffect } from "react";
import type { RefObject } from "react";

// While `actif` is true, calls `fermer` on a click outside `ref` or on Escape.
export function useFermerAuClicExterieur(
  ref: RefObject<HTMLElement | null>,
  actif: boolean,
  fermer: () => void,
) {
  useEffect(() => {
    if (!actif) return;
    const surClic = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) fermer();
    };
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") fermer();
    };
    document.addEventListener("mousedown", surClic);
    document.addEventListener("keydown", surTouche);
    return () => {
      document.removeEventListener("mousedown", surClic);
      document.removeEventListener("keydown", surTouche);
    };
  }, [ref, actif, fermer]);
}
