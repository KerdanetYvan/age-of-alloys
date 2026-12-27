"use client";

import { useAlliageVisible } from "./FiltreAlliage";

export type ColonnePieces = { id: string | null, nom: string, valeurs: string[] };

// A column header and its cells are hidden together when the filter excludes the alloy.
function Colonne({ colonne, ligne }: { colonne: ColonnePieces, ligne: number | "titre" }) {
  const visible = useAlliageVisible(colonne.id);
  if (!visible) return null;
  return ligne === "titre"
    ? <th className="w-1/6 min-w-28 py-3 text-left text-[17px] font-semibold leading-[27px] max-md:min-w-0 max-md:text-center max-md:text-[14px]">{colonne.nom}</th>
    : <td className="py-3 text-[15.2px] leading-[22px] max-md:text-center max-md:text-[14px]">{colonne.valeurs[ligne]}</td>;
}

// "Piece by piece (protection · durability)": one row per piece, one column per material.
export default function TableauPieces({ pieces, colonnes }: { pieces: string[], colonnes: ColonnePieces[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-136 border-collapse max-md:min-w-0 max-md:table-fixed">
        <thead>
          <tr className="border-b border-trait">
            <th className="w-1/4 py-3 text-left text-[17px] font-semibold leading-[27px] text-texte-attenue max-md:w-22 max-md:text-[14px]">Pièce</th>
            {colonnes.map((colonne) => <Colonne key={colonne.nom} colonne={colonne} ligne="titre" />)}
          </tr>
        </thead>
        <tbody>
          {pieces.map((piece, i) => (
            <tr key={piece} className="border-b border-trait">
              <th scope="row" className="py-3 text-left text-[14px] font-normal leading-[22px] text-texte-attenue">{piece}</th>
              {colonnes.map((colonne) => <Colonne key={colonne.nom} colonne={colonne} ligne={i} />)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
