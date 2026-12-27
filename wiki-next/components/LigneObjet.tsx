"use client";

import Image from "next/image";
import { useAlliageVisible } from "./FiltreAlliage";

export type StatObjet = { nom: string, valeur: string };

// `alliage` is null for a reference (iron, diamond): drawn with an outline badge, never filtered out.
type Props = { alliage: string | null, couleur?: string, badge: string, icone: string, nom: string, texte: string, stats: StatObjet[] };

const fonds: Record<string, string> = { bronze: "bg-bronze", duralumin: "bg-duralumin", steel: "bg-acier" };

// One row of the lists: the icon and the name with its badge, a sentence, and the numbers.
export default function LigneObjet({ alliage, badge, icone, nom, texte, stats }: Omit<Props, "couleur">) {
  const visible = useAlliageVisible(alliage);
  if (!visible) return null;
  return (
    <div className="flex flex-col gap-4 border-b border-trait py-4 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex shrink-0 items-center gap-3.5 lg:w-80">
        <Image src={icone} alt="" width={48} height={48} unoptimized className="size-12 shrink-0 [image-rendering:pixelated]" />
        <div className="flex flex-col items-start gap-1">
          <p className="text-[17px] font-semibold leading-[27px]">{nom}</p>
          <span
            className={`rounded-lg px-3 py-1 font-rustre text-[14px] font-bold uppercase leading-4 tracking-[0.06em] ${
              alliage ? `${fonds[alliage] ?? "bg-trait"} text-encre` : "border-2 border-texte-attenue text-texte-attenue"
            }`}
          >
            {badge}
          </span>
        </div>
      </div>
      <p className="min-w-0 flex-1 text-[14px] leading-[22px] text-texte-attenue">{texte}</p>
      <dl className="flex flex-wrap max-md:flex-nowrap max-md:gap-2 lg:shrink-0 lg:flex-nowrap">
        {stats.map((stat) => (
          <div key={stat.nom} className="flex w-1/2 flex-col gap-0.5 max-md:w-auto max-md:min-w-0 max-md:flex-1 max-md:items-center max-md:text-center sm:w-27.5">
            <dt className="text-[12px] font-medium leading-4 text-texte-attenue">{stat.nom}</dt>
            <dd className="text-[17px] font-semibold leading-[27px]">{stat.valeur}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
