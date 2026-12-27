"use client";

import Image from "next/image";
import { useState } from "react";
import type { MethodeInstallation } from "@/lib/types";
import EtapeInstallation from "./EtapeInstallation";

// Tabs + card of steps. The active tab is drawn as part of the card (same background, no bottom border).
export default function OngletsInstallation({ methodes, version }: { methodes: MethodeInstallation[], version: string }) {
  const [actif, setActif] = useState(0);
  const methode = methodes[actif];

  return (
    <div className="flex flex-col isolate">
      <div role="tablist" aria-label="Méthode d'installation" className="-mb-[3px] flex gap-2">
        {methodes.map((m, index) => {
          const selectionne = index === actif;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              id={`onglet-${m.id}`}
              aria-selected={selectionne}
              aria-controls="panneau-installation"
              onClick={() => setActif(index)}
              className={`relative flex min-w-0 flex-1 items-center gap-2 rounded-t-xl border-3 border-contour px-3 py-2.5 text-left font-rustre text-[16px] font-bold leading-5 sm:flex-none sm:gap-2.5 sm:py-3.25 sm:pl-5 sm:pr-5.5 sm:text-[22px] sm:leading-7 max-md:text-[19px] max-md:leading-6 ${
                selectionne ? "z-2 border-b-0 bg-surface pb-3.5 text-texte sm:pb-4" : "bg-fond text-texte-attenue"
              }`}
            >
              <Image src={m.icone} alt="" width={26} height={26} unoptimized className="shrink-0" />
              <span className="sm:whitespace-nowrap">{m.titre}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="panneau-installation"
        aria-labelledby={`onglet-${methode.id}`}
        className="z-1 flex flex-col gap-6 rounded-b-[14px] rounded-tr-[14px] max-md:rounded-tr-none border-3 border-contour bg-surface px-5 pb-6 pt-8 shadow-autocollant sm:px-10 sm:pb-9"
      >
        <p className="max-w-205 text-texte-attenue">{methode.intro}</p>
        <div className="flex flex-col divide-y-2 divide-trait">
          {methode.etapes.map((etape, index) => (
            <EtapeInstallation key={etape.titre} numero={index + 1} etape={etape} version={version} />
          ))}
        </div>
      </div>
    </div>
  );
}
