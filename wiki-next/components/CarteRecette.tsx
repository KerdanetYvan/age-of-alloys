import Image from "next/image";
import type { GroupeRecette } from "@/lib/types";
import BadgeType from "./BadgeType";

// A card of the grid: the kind, the result, the ingredients and one line of summary. A click opens the modal.
export default function CarteRecette({ carte, onOuvrir }: { carte: GroupeRecette, onOuvrir: () => void }) {
  return (
    <button
      type="button"
      onClick={onOuvrir}
      className="flex h-full w-full cursor-pointer flex-col items-start gap-3 rounded-[14px] border-2 border-trait bg-surface p-4 text-left transition-colors hover:border-cuivre focus-visible:border-cuivre"
    >
      <span className="flex w-full flex-wrap justify-end gap-1.5">
        {carte.types.map((type) => <BadgeType key={type.kind} kind={type.kind} nom={type.nomType} />)}
      </span>
      <span className="flex w-full items-center gap-3.5">
        <Image src={carte.image} alt="" width={52} height={52} unoptimized className="size-13 shrink-0 [image-rendering:pixelated]" />
        <span className="min-w-0 flex-1 text-[17px] font-semibold leading-[27px]">{carte.nom}</span>
      </span>
      <span className="flex w-full flex-wrap items-center justify-center gap-1.5">
        {carte.ingredients.map((ingredient) => (
          <Image key={ingredient.nom} src={ingredient.image} alt={ingredient.nom} title={ingredient.nom} width={30} height={30} unoptimized className="size-7.5 [image-rendering:pixelated]" />
        ))}
      </span>
      <span className="w-full text-[14px] leading-[22px] text-texte-attenue">{carte.resume}</span>
    </button>
  );
}
