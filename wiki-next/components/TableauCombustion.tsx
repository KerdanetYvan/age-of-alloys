import Image from "next/image";

export type LigneCombustion = { id: string, nom: string, icones: string[], valeurs: string[] };

// One row per fuel, one column per foundry. It scrolls sideways on a narrow screen.
export default function TableauCombustion({ colonnes, lignes }: { colonnes: string[], lignes: LigneCombustion[] }) {
  return (
    <>
    {/* Phone: one block per fuel, icons centred, then one value per foundry under its name. */}
    <div className="flex flex-col md:hidden">
      {lignes.map((ligne) => (
        <div key={ligne.id} className="flex flex-col items-center gap-3 border-b border-trait py-4">
          <div className="flex items-center justify-center gap-2.5">
            {ligne.icones.map((icone) => (
              <Image key={icone} src={icone} alt="" width={44} height={44} unoptimized className="size-11 [image-rendering:pixelated]" />
            ))}
            <span className="sr-only">{ligne.nom}</span>
          </div>
          <div className="flex w-full">
            {ligne.valeurs.map((valeur, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-0.5 text-center">
                <span className="text-[12px] font-semibold leading-4">{colonnes[i]}</span>
                <span className="leading-[26px]">{valeur}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
    <div className="overflow-x-auto max-md:hidden">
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
    </>
  );
}
