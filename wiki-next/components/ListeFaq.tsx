"use client";

import { useState } from "react";
import type { SectionFaq } from "@/lib/types";
import QuestionRessource from "./QuestionRessource";
import TitreDeSection from "./TitreDeSection";
import IconeMasque from "./IconeMasque";

// "Où" and "ou" must find each other: no accents, no case.
const simplifier = (texte: string) => texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// The search field and the sections of questions: only the questions that match stay, the empty sections disappear.
export default function ListeFaq({ sections }: { sections: SectionFaq[] }) {
  const [recherche, setRecherche] = useState("");
  const motCle = simplifier(recherche.trim());

  const visibles = sections
    .map((section) => ({
      ...section,
      questions: section.questions.filter((q) => motCle === "" || simplifier(`${q.question} ${q.reponse}`).includes(motCle)),
    }))
    .filter((section) => section.questions.length > 0);

  return (
    <>
      <label className="flex h-11.25 w-full max-w-130 items-center gap-2.5 rounded-[10px] border-[1.5px] border-contour bg-surface py-2.5 pl-4 pr-3.5">
        <IconeMasque src="/images/icones/loupe.svg" taille={18} couleur="bg-texte-attenue" />
        <input
          type="search"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher une question…"
          aria-label="Rechercher une question"
          className="min-w-0 flex-1 bg-transparent text-[14px] leading-[22px] outline-none placeholder:text-texte-attenue"
        />
      </label>

      {visibles.length === 0 ? (
        <p className="rounded-xl bg-encart-info-fond px-5.5 py-4">Aucune question ne correspond à cette recherche.</p>
      ) : (
        <div className="flex flex-col gap-10">
          {visibles.map((section) => (
            <section key={section.titre} className="flex flex-col gap-2">
              <TitreDeSection titre={section.titre} />
              <div>
                {section.questions.map((q) => <QuestionRessource key={q.question} {...q} />)}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
