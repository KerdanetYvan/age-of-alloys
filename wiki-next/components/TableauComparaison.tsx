export type LigneComparaison = { nom: string, valeurs: string[] };

// A table with one row per alloy. It scrolls sideways on a narrow screen.
export default function TableauComparaison({ colonnes, lignes }: { colonnes: string[], lignes: LigneComparaison[] }) {
  return (
    <>
    {/* Phone: turned around (one row per criterion, one column per alloy) so that it fits without scrolling. */}
    <table className="w-full table-fixed border-collapse text-left md:hidden">
      <thead>
        <tr className="border-b border-trait">
          <th className="w-26 py-3" />
          {lignes.map((ligne) => (
            <th key={ligne.nom} className="py-3 text-center text-[13.5px] font-semibold leading-5">{ligne.nom}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {colonnes.slice(1).map((critere, j) => (
          <tr key={critere} className="border-b border-trait">
            <th scope="row" className="py-3 pr-2 text-left text-[15px] font-semibold leading-5 text-texte-attenue">{critere}</th>
            {lignes.map((ligne) => (
              <td key={ligne.nom} className="py-3 text-center text-[15px] leading-5">{ligne.valeurs[j]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <div className="overflow-x-auto max-md:hidden">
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
    </>
  );
}
