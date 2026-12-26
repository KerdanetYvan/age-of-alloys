"use client";

import { useRef } from "react";
import { LANGUES_CHOISIES, memoriserLangue, useEtatTraduction, useLangueChoisie, type LangueChoisie } from "@/lib/langueChoisie";
import { memoriserTheme, THEMES_CHOISIS, useThemeChoisi, type ThemeChoisi } from "@/lib/themeChoisi";
import { useDeroulement } from "@/lib/useDeroulement";

const themes = THEMES_CHOISIS.map((t) => t[0].toUpperCase() + t.slice(1));

// The names of the languages are never translated.
function Options({ options, choisie, surChoix, traduire = true }: { options: string[], choisie: string, surChoix: (option: string) => void, traduire?: boolean }) {
  return (
    <div className="flex gap-2" translate={traduire ? undefined : "no"}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === choisie}
          onClick={() => surChoix(option)}
          className={`rounded-lg border-2 px-3.5 py-2 text-[17px] font-semibold leading-[27px] ${
            option === choisie ? "border-contour bg-chaleur-5 text-encre" : "border-trait bg-fond text-texte"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

// The language and the theme are kept in the browser: the language translates the pages (see TraducteurPage), the
// theme sets the colors (see themeChoisi).
export default function ReglagesPanneau() {
  const langue = useLangueChoisie();
  const etat = useEtatTraduction();
  const theme = useThemeChoisi();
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
          <Options
            traduire={false}
            options={LANGUES_CHOISIES.map((l) => l.toUpperCase())}
            choisie={langue.toUpperCase()}
            surChoix={(option) => memoriserLangue(option.toLowerCase() as LangueChoisie)}
          />
          <p className="text-[12px] font-medium leading-4 text-texte-attenue">
            Les langues autres que le français sont traduites automatiquement.
          </p>
          {etat !== "repos" && (
            <p role="status" className="text-[12px] font-medium leading-4 text-cuivre">
              {etat === "en-cours" ? "Traduction en cours…" : "Traduction indisponible, texte en français."}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte-attenue">THÈME</p>
          <Options
            options={themes}
            choisie={theme[0].toUpperCase() + theme.slice(1)}
            surChoix={(option) => memoriserTheme(option.toLowerCase() as ThemeChoisi)}
          />
        </div>
      </div>
    </div>
  );
}
