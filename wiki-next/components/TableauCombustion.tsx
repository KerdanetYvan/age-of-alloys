import Image from "next/image";

export type LigneCombustion = { id: string, nom: string, icones: string[], valeurs: string[] };

// One row per fuel, one column per foundry. It scrolls sideways on a narrow screen.
export default function TableauCombustion({ colonnes, lignes }: { colonnes: string[], lignes: LigneCombustion[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-120 border-collapse">
        <thead>
          <tr className="border-b border-trait">
            <th className="py-3 text-left text-[17px] font-semibold leading-[27px]">Combustible</th>
            {colonnes.map((colonne) => (
              <th key={colonne} className="w-36 py-3 text-right text-[17px] font-semibold leading-[27px] sm:w-50">{colonne}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lignes.map((ligne) => (
            <tr key={ligne.id} className="border-b border-trait">
              <th scope="row" className="py-3 text-left">
                <span className="flex items-center gap-2.5">
                  {ligne.icones.map((icone) => (
                    <Image key={icone} src={icone} alt="" width={44} height={44} unoptimized className="size-11 [image-rendering:pixelated]" />
                  ))}
                  <span className="sr-only">{ligne.nom}</span>
                </span>
              </th>
              {ligne.valeurs.map((valeur, i) => (
                <td key={i} className="py-3 text-right leading-[26px]">{valeur}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
