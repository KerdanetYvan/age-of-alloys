"use client";

import { useEffect, useRef, useState } from "react";

// "Filtres : Aucun ▾": a dropdown where several kinds can be ticked at once.
export default function FiltreTypes({ options, valeur, onChange }: { options: { id: string, nom: string }[], valeur: string[], onChange: (valeur: string[]) => void }) {
  const [ouvert, setOuvert] = useState(false);
  const racine = useRef<HTMLDivElement>(null);

  // The panel closes on a click elsewhere and on Escape.
  useEffect(() => {
    if (!ouvert) return;
    const dehors = (e: PointerEvent) => { if (!racine.current?.contains(e.target as Node)) setOuvert(false); };
    const echap = (e: KeyboardEvent) => { if (e.key === "Escape") setOuvert(false); };
    document.addEventListener("pointerdown", dehors);
    document.addEventListener("keydown", echap);
    return () => { document.removeEventListener("pointerdown", dehors); document.removeEventListener("keydown", echap); };
  }, [ouvert]);

  const choisis = options.filter((o) => valeur.includes(o.id));
  const resume = choisis.length === 0 ? "Aucun" : choisis.length <= 2 ? choisis.map((o) => o.nom).join(", ") : `${choisis.length} types`;

  return (
    <div ref={racine} className="relative w-full lg:w-72 lg:shrink-0">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={ouvert}
        onClick={() => setOuvert(!ouvert)}
        className="flex h-11.5 w-full cursor-pointer items-center gap-2 rounded-[10px] border-[1.5px] border-contour bg-surface py-2.5 pl-4 pr-3.5 text-left"
      >
        <span className="text-[14px] leading-[22px] text-texte-attenue">Filtres :</span>
        <span className="min-w-0 flex-1 truncate text-[17px] font-semibold leading-[27px]">{resume}</span>
        <span className="text-[17px] font-semibold leading-[27px]" aria-hidden="true">▾</span>
      </button>
      {ouvert && (
        <div className="absolute left-0 right-0 top-full z-10 mt-1.5 flex flex-col gap-1 rounded-[10px] border-[1.5px] border-contour bg-surface p-2 shadow-autocollant-petit">
          {options.map((option) => (
            <label key={option.id} className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-fond">
              <input
                type="checkbox"
                checked={valeur.includes(option.id)}
                onChange={() => onChange(valeur.includes(option.id) ? valeur.filter((v) => v !== option.id) : [...valeur, option.id])}
                className="size-4 accent-cuivre"
              />
              <span className="text-[14px] leading-[22px]">{option.nom}</span>
            </label>
          ))}
          {valeur.length > 0 && (
            <button type="button" onClick={() => onChange([])} className="cursor-pointer rounded-md px-2 py-1.5 text-left text-[14px] leading-[22px] text-cuivre hover:bg-fond">
              Tout décocher
            </button>
          )}
        </div>
      )}
    </div>
  );
}
