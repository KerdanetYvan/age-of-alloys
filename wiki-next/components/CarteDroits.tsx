import Image from "next/image";

const styles = {
  permis: { fond: "bg-autorise-fond", pastille: "bg-autorise", texte: "text-autorise", symbole: "/images/icones/pastille-coche.svg" },
  interdit: { fond: "bg-interdit-fond", pastille: "bg-interdit", texte: "text-interdit", symbole: "/images/icones/pastille-croix.svg" },
};

// A card with a colored tab (green: allowed, red: forbidden) and lines that start with a round mark.
export default function CarteDroits({ type, titre, lignes }: { type: "permis" | "interdit", titre: string, lignes: string[] }) {
  const style = styles[type];

  return (
    <section className="flex w-full flex-col items-start">
      <h3 className={`rounded-t-xl px-4.5 pb-3 pt-2.25 font-rustre text-[14px] font-bold uppercase leading-4 tracking-[0.06em] ${style.fond} ${style.texte}`}>
        {titre}
      </h3>
      <ul className={`flex w-full flex-col gap-1.5 rounded-b-[14px] rounded-tr-[14px] px-5 py-5 max-md:px-7 max-md:py-7 sm:px-7 ${style.fond}`}>
        {lignes.map((ligne) => (
          <li key={ligne} className="flex items-start gap-3.5 py-1.5 max-md:gap-3">
            <span className={`flex size-5.5 max-md:size-6 shrink-0 items-center justify-center rounded-[5px] ${style.pastille}`} aria-hidden="true">
              <Image src={style.symbole} alt="" width={14} height={14} unoptimized />
            </span>
            <span className="min-w-0 flex-1 leading-6.5">{ligne}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
