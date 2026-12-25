// A label on the left and its value on the right, as in the stat blocks of the content pages.
export default function LigneChiffres({ libelle, valeur }: { libelle: string, valeur: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-[14px] leading-[22px] text-texte-attenue">{libelle}</p>
      <p className="text-[17px] font-semibold leading-[27px]">{valeur}</p>
    </div>
  );
}
