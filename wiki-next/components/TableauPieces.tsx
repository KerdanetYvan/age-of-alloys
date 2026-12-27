"use client";

import { useAlliageVisible } from "./FiltreAlliage";

export type ColonnePieces = { id: string | null, nom: string, valeurs: string[] };

// A column header and its cells are hidden together when the filter excludes the alloy.
function Colonne({ colonne, ligne }: { colonne: ColonnePieces, ligne: number | "titre" }) {
  const visible = useAlliageVisible(colonne.id);
  if (!visible) return null;
  return ligne === "titre"
    ? <th className="w-1/6 min-w-28 py-3 text-left text-[17px] font-semibold leading-[27px]">{colonne.nom}</th>
    : <td className="py-3 text-[15.2px] leading-[22px]">{colonne.valeurs[ligne]}</td>;
}

// Phone version: one row per material, one column per piece, hidden when the filter excludes the alloy.
function RangeeMateriau({ colonne }: { colonne: ColonnePieces }) {
  const visible = useAlliageVisible(colonne.id);
  if (!visible) return null;
  return (
    <tr className="border-b border-trait">
      <th scope="row" className="py-3 pr-1 text-left text-[14px] font-semibold leading-5">{colonne.nom}</th>
      {colonne.valeurs.map((valeur, i) => (
        <td key={i} className="py-3 text-center text-[13px] leading-5">{valeur}</td>
      ))}
    </tr>
  );
}

// "Piece by piece (protection · durability)": one row per piece, one column per material.
export default function TableauPieces({ pieces, colonnes }: { pieces: string[], colonnes: ColonnePieces[] }) {
  return (
    <>
    <table className="w-full table-fixed border-collapse md:hidden">
      <thead>
        <tr className="border-b border-trait">
          <th className="w-21 py-3" />
          {pieces.map((piece) => (
            <th key={piece} className="py-3 text-center text-[12px] font-normal leading-4 text-texte-attenue">{piece}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {colonnes.map((colonne) => <RangeeMateriau key={colonne.nom} colonne={colonne} />)}
      </tbody>
    </table>
    <div className="overflow-x-auto max-md:hidden">
      <table className="w-full min-w-136 border-collapse">
        <thead>
          <tr className="border-b border-trait">
            <th className="w-1/4 py-3 text-left text-[17px] font-semibold leading-[27px] text-texte-attenue">Pièce</th>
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
    </>
  );
}
