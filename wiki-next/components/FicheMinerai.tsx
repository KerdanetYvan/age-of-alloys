import Image from "next/image";
import LigneChiffres from "./LigneChiffres";

export type FicheMineraiProps = {
  nom: string;
  textures: string[];
  phrase: string;
  alliage: { nom: string; image: string };
  chiffres: { libelle: string; valeur: string }[];
};

// One ore: its name and four textures, a sentence, the alloy it serves, and its numbers.
export default function FicheMinerai({ nom, textures, phrase, alliage, chiffres }: FicheMineraiProps) {
  return (
    <div className="flex flex-col gap-6 border-b-2 border-trait py-7 lg:flex-row lg:gap-10">
      <div className="flex flex-col gap-4 lg:w-85 lg:shrink-0">
        <h3 className="font-titre text-[28px] font-semibold leading-8">{nom}</h3>
        <div className="flex gap-2.5">
          {textures.map((texture) => (
            <Image key={texture} src={texture} alt="" width={44} height={44} unoptimized className="size-11 [image-rendering:pixelated]" />
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col items-start gap-3.5">
        <p>{phrase}</p>
        <div className="flex items-center gap-2">
          <span className="text-[14px] leading-[22px] text-texte-attenue">Sert à faire du</span>
          <Image src={alliage.image} alt="" width={24} height={24} unoptimized className="[image-rendering:pixelated]" />
          <span className="text-[17px] font-semibold leading-[27px]">{alliage.nom}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 lg:w-75 lg:shrink-0">
        {chiffres.map((c) => (
          <LigneChiffres key={c.libelle} {...c} />
        ))}
      </div>
    </div>
  );
}
