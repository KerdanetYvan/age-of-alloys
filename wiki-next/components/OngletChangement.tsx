const couleurs = {
  added: { label: "AJOUTÉ", texte: "text-cuivre" },
  changed: { label: "MODIFIÉ", texte: "text-duralumin" },
  fixed: { label: "CORRIGÉ", texte: "text-manganese" },
};

export type TypeChangement = keyof typeof couleurs;

// A tab (Ajouté, Modifié, Corrigé) stuck on top of a card of bullet lines.
export default function OngletChangement({ type, lignes }: { type: TypeChangement, lignes: string[] }) {
  const { label, texte } = couleurs[type];

  return (
    <section className="flex w-full flex-col items-start">
      <h3 className={`rounded-t-xl bg-surface px-4.5 pb-3 pt-2.25 font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] ${texte}`}>
        {label}
      </h3>
      <ul className="flex w-full flex-col gap-2.5 rounded-b-[14px] rounded-tr-[14px] bg-surface px-5 pb-6 pt-5.5 sm:px-7">
        {lignes.map((ligne) => (
          <li key={ligne} className="flex items-start gap-3.5">
            <span className="flex h-3.75 w-1.5 shrink-0 flex-col pt-2.25" aria-hidden="true">
              <span className="size-1.5 bg-cuivre" />
            </span>
            <span className="min-w-0 flex-1 leading-6.5">{ligne}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
