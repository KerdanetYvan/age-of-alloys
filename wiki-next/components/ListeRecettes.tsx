"use client";

import { useState } from "react";
import { typesRecettes } from "@/lib/typesRecettes";
import type { GroupeRecette as Carte } from "@/lib/types";
import CarteRecette from "./CarteRecette";
import FiltreTypes from "./FiltreTypes";
import ModaleRecette from "./ModaleRecette";
import Pagination from "./Pagination";
import IconeMasque from "./IconeMasque";

const PAR_PAGE = 12;

// "Fonderie d'alliages" and "fonderie d alliages" must find each other: no accents, no case.
const simplifier = (texte: string) => texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// The toolbar, the grid, the pagination and the modal. All the state lives here: the recipes come ready from the server.
export default function ListeRecettes({ cartes }: { cartes: Carte[] }) {
  const [recherche, setRecherche] = useState("");
  const [types, setTypes] = useState<string[]>([]);
  const [tri, setTri] = useState<"nom" | "type">("nom");
  const [page, setPage] = useState(1);
  const [ouverte, setOuverte] = useState<Carte | null>(null);

  // Only the kinds that exist in this version are offered in the filter.
  const options = typesRecettes.filter((t) => cartes.some((c) => c.types.some((x) => x.kind === t.id)));

  const motCle = simplifier(recherche.trim());
  const trouvees = cartes
    .filter((c) => types.length === 0 || c.types.some((t) => types.includes(t.kind)))
    .filter((c) => motCle === "" || simplifier([c.nom, ...c.ingredients.map((i) => i.nom)].join(" ")).includes(motCle))
    .sort((a, b) => (tri === "type" ? a.types[0].nomType.localeCompare(b.types[0].nomType, "fr") : 0) || a.nom.localeCompare(b.nom, "fr"));

  const total = Math.max(1, Math.ceil(trouvees.length / PAR_PAGE));
  const courante = Math.min(page, total);
  const visibles = trouvees.slice((courante - 1) * PAR_PAGE, courante * PAR_PAGE);

  // Every change of the search puts the reader back on the first page.
  const changer = <T,>(setter: (valeur: T) => void) => (valeur: T) => { setter(valeur); setPage(1); };

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 max-md:gap-3 lg:flex-row lg:items-center">
          <label className="flex h-11.5 min-w-0 flex-1 items-center gap-2.5 rounded-[10px] border-[1.5px] border-contour bg-surface py-2.5 pl-4 pr-3.5">
            <IconeMasque src="/images/icones/loupe.svg" taille={18} couleur="bg-texte-attenue" />
            <input
              type="search"
              value={recherche}
              onChange={(e) => changer(setRecherche)(e.target.value)}
              placeholder="Rechercher une recette…"
              aria-label="Rechercher une recette"
              className="min-w-0 flex-1 bg-transparent text-[14px] leading-[22px] outline-none placeholder:text-texte-attenue"
            />
          </label>
          {/* `contents` keeps the desktop layout; under 768px the filter and the sort sit side by side. */}
          <div className="contents max-md:grid max-md:grid-cols-2 max-md:items-start max-md:gap-2.5">
          <FiltreTypes options={options} valeur={types} onChange={changer(setTypes)} />
          <label className="flex h-11.5 w-full items-center gap-2 rounded-[10px] border-[1.5px] border-contour bg-surface py-2.5 pl-4 pr-3.5 lg:w-72 lg:shrink-0">
            <span className="text-[14px] leading-[22px] text-texte-attenue">Trier par :</span>
            <select
              value={tri}
              onChange={(e) => changer(setTri)(e.target.value as "nom" | "type")}
              className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent text-[17px] font-semibold leading-[27px] outline-none"
            >
              <option value="nom">Nom</option>
              <option value="type">Type</option>
            </select>
            <span className="pointer-events-none text-[17px] font-semibold leading-[27px]" aria-hidden="true">▾</span>
          </label>
          </div>
        </div>
        <p className="text-[14px] leading-[22px] text-texte-attenue" aria-live="polite">
          {trouvees.length} recette{trouvees.length > 1 ? "s" : ""}
        </p>
      </div>

      {visibles.length === 0 ? (
        <p className="rounded-xl bg-encart-info-fond px-5.5 py-4">Aucune recette ne correspond à cette recherche.</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibles.map((carte) => (
            <li key={carte.id}>
              <CarteRecette carte={carte} onOuvrir={() => setOuverte(carte)} />
            </li>
          ))}
        </ul>
      )}

      <Pagination page={courante} total={total} onChange={setPage} />
      {ouverte && <ModaleRecette key={ouverte.id} carte={ouverte} onFermer={() => setOuverte(null)} />}
    </div>
  );
}
