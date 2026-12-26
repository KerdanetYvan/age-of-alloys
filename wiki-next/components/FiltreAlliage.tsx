"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// The alloy chosen in the filter: "tous", or the id of an alloy. The rows read it to know whether to show.
const FiltreContext = createContext("tous");

// Whether a row of this alloy is shown. A row without alloy (iron, diamond) is a reference: always shown.
export function useAlliageVisible(alliage: string | null): boolean {
  const choix = useContext(FiltreContext);
  return alliage === null || choix === "tous" || choix === alliage;
}

// The "Alliages : Tous" dropdown, and the provider that lets the rows below follow it.
export default function FiltreAlliage({ alliages, children }: { alliages: { id: string, nom: string }[], children: ReactNode }) {
  const [choix, setChoix] = useState("tous");
  return (
    <FiltreContext.Provider value={choix}>
      <label className="flex h-11.5 w-full max-w-72 items-center gap-2 rounded-[10px] border-[1.5px] border-contour bg-surface py-2.5 pl-4 pr-3.5">
        <span className="text-[14px] leading-[22px] text-texte-attenue">Alliages :</span>
        <select
          value={choix}
          onChange={(e) => setChoix(e.target.value)}
          className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent text-[17px] font-semibold leading-[27px] outline-none"
        >
          <option value="tous">Tous</option>
          {alliages.map((a) => (
            <option key={a.id} value={a.id}>{a.nom}</option>
          ))}
        </select>
        <span className="pointer-events-none text-[17px] font-semibold leading-[27px]" aria-hidden="true">▾</span>
      </label>
      {children}
    </FiltreContext.Provider>
  );
}
