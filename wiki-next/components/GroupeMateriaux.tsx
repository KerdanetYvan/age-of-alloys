import Image from "next/image";

// One group of "Materials and blocks": a title and a sentence on the left, the icons of its items on the right.
export default function GroupeMateriaux({ titre, texte, icones }: { titre: string, texte: string, icones: { id: string, nom: string, image: string }[] }) {
  return (
    <div className="flex flex-col gap-4 border-b border-trait py-5.5 md:flex-row md:items-center md:gap-12">
      <div className="flex flex-col gap-1.5 md:w-100 md:shrink-0">
        <h3 className="font-rustre text-[22px] font-bold leading-7">{titre}</h3>
        <p className="text-[14px] leading-[22px] text-texte-attenue">{texte}</p>
      </div>
      <ul className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
        {icones.map((icone) => (
          <li key={icone.id}>
            <Image src={icone.image} alt={icone.nom} title={icone.nom} width={44} height={44} unoptimized className="size-11 [image-rendering:pixelated]" />
          </li>
        ))}
      </ul>
    </div>
  );
}
