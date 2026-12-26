"use client";

import { useEffect } from "react";
import { definirEtatTraduction, useLangueChoisie } from "@/lib/langueChoisie";
import { demarrerTraduction } from "@/lib/traducteurDom";

// Translates the page that is displayed when the reader chose another language than French. It renders nothing.
export default function TraducteurPage() {
  const langue = useLangueChoisie();

  useEffect(() => {
    document.documentElement.lang = langue;
    if (langue === "fr") {
      definirEtatTraduction("repos");
      return;
    }
    const arreter = demarrerTraduction(langue, (etat) => {
      definirEtatTraduction(etat);
      // The page stays in French when the service does not answer.
      if (etat === "indisponible") document.documentElement.lang = "fr";
    });
    return () => {
      arreter();
      definirEtatTraduction("repos");
    };
  }, [langue]);

  return null;
}
