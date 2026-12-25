"use client";

import { useRef, useState } from "react";
import { useDeroulement } from "@/lib/useDeroulement";

const langues = ["FR", "EN", "ES", "DE"];
const themes = ["Clair", "Sombre", "Auto"];

function Options({ options, choisie, surChoix }: { options: string[], choisie: string, surChoix: (option: string) => void }) {
  return (
    <div className="flex gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === choisie}
          onClick={() => surChoix(option)}
          className={`rounded-lg border-2 px-3.5 py-2 text-[17px] font-semibold leading-[27px] ${
            option === choisie ? "border-contour bg-chaleur-5 text-contour" : "border-trait bg-fond text-texte"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

// For now the choices only change the selection: the dark theme (#266) and the
// automatic translation will use them later.
export default function ReglagesPanneau() {
  const [langue, setLangue] = useState("FR");
  const [theme, setTheme] = useState("Clair");
  const panneauRef = useRef<HTMLDivElement>(null);
  // Same opening as the version selector; the panel hangs from the right (the right edge stays under the gear).
  useDeroulement(panneauRef, true, (panneau) => panneau.offsetWidth * 0.55);

  return (
    // Border and shadow on the animated box, padding and fixed width on the inner part (see MenuDeroulant).
    <div ref={panneauRef} className="flex w-75 justify-end rounded-xl border-3 border-contour bg-surface shadow-autocollant">
      <div className="flex w-73.5 shrink-0 flex-col gap-4.5 p-5">
        <p className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-cuivre">RÉGLAGES</p>

        <div className="flex flex-col gap-2">
          <p className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte-attenue">LANGUE</p>
          <Options options={langues} choisie={langue} surChoix={setLangue} />
          <p className="text-[12px] font-medium leading-4 text-texte-attenue">
            Les langues autres que le français sont traduites automatiquement.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte-attenue">THÈME</p>
          <Options options={themes} choisie={theme} surChoix={setTheme} />
        </div>
      </div>
    </div>
  );
}
