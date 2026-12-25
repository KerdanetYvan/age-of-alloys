export type LigneComparaison = { nom: string, valeurs: string[] };

// A table with one row per alloy. It scrolls sideways on a narrow screen.
export default function TableauComparaison({ colonnes, lignes }: { colonnes: string[], lignes: LigneComparaison[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-176 border-collapse text-left">
        <thead>
          <tr className="border-b border-trait">
            <th className="h-12 w-[22%] py-3 text-[17px] font-semibold leading-[27px] text-texte-attenue">{colonnes[0]}</th>
            {colonnes.slice(1).map((colonne) => (
              <th key={colonne} className="h-12 py-3 text-[17px] font-semibold leading-[27px]">{colonne}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lignes.map((ligne) => (
            <tr key={ligne.nom} className="border-b border-trait">
              <th className="h-12 py-3 text-[17px] font-semibold leading-[27px] text-texte-attenue">{ligne.nom}</th>
              {ligne.valeurs.map((valeur, i) => (
                <td key={i} className="h-12 py-3 text-[15px] leading-[22px]">{valeur}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
