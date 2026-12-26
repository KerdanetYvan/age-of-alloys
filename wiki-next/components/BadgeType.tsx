import type { Recipe } from "@/lib/types";

const fonds: Record<Recipe["kind"], string> = {
  crafting: "bg-cuivre",
  smelting: "bg-chaleur-4",
  blasting: "bg-chaleur-bleu",
  foundry: "bg-magnesium",
  smithing: "bg-acier",
};

// The kind of a recipe (Établi, Fonderie...) as a small colored label.
export default function BadgeType({ kind, nom }: { kind: Recipe["kind"], nom: string }) {
  return (
    <span className={`rounded-lg px-3 py-1 font-rustre text-[14px] font-bold uppercase leading-4 tracking-[0.06em] text-contour ${fonds[kind]}`}>
      {nom}
    </span>
  );
}
