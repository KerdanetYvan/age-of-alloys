import Image from "next/image";
import type { CarteRecette, CaseRecette } from "@/lib/types";
import RecetteFonderie from "./RecetteFonderie";

function Slot({ image, nombre }: CaseRecette) {
  return (
    <div className="relative flex size-10 shrink-0 items-center justify-center border border-trait bg-fond">
      {image && <Image src={image} alt="" width={32} height={32} unoptimized className="size-8 [image-rendering:pixelated]" />}
      {nombre !== undefined && nombre > 1 && (
        <span className="absolute bottom-0 right-0.5 text-[14px] leading-[22px] [text-shadow:1px_1px_0_var(--color-surface)]">{nombre}</span>
      )}
    </div>
  );
}

const Fleche = () => <span className="font-rustre text-[22px] font-bold text-cuivre" aria-hidden="true">→</span>;

// The window of a recipe: the one of the foundry as in the mockup, a simple drawing for the others.
export default function FenetreRecette({ carte }: { carte: CarteRecette }) {
  const f = carte.fenetre;
  if (f.genre === "foundry") {
    return (
      <RecetteFonderie titre={carte.nom} ingredients={f.ingredients} combustible={f.combustible} resultat={f.resultat} legende={carte.legende} chaleur={f.chaleur} />
    );
  }
  return (
    <div className="flex w-full max-w-80 flex-col items-center gap-2.5 border border-trait bg-surface p-3 lg:w-80">
      <p className="font-rustre text-[22px] font-bold leading-7 text-cuivre">{carte.nom}</p>
      <div className="flex items-center justify-center gap-3 py-3" role="img" aria-label={carte.legende}>
        {f.genre === "crafting" && (
          <>
            <div className="grid grid-cols-3 gap-0.5">
              {f.grille.map((image, i) => <Slot key={i} image={image} />)}
            </div>
            <Fleche />
            <Slot {...f.resultat} />
          </>
        )}
        {f.genre === "cuisson" && (
          <>
            <Slot {...f.entree} />
            <Fleche />
            <Slot {...f.resultat} />
          </>
        )}
        {f.genre === "smithing" && (
          <>
            <div className="flex gap-0.5">
              {f.entrees.map((entree, i) => <Slot key={i} {...entree} />)}
            </div>
            <Fleche />
            <Slot {...f.resultat} />
          </>
        )}
      </div>
      <p className="text-center text-[12px] font-medium leading-4 text-texte-attenue">{carte.legende}</p>
      <p className="text-[14px] leading-[22px]">{carte.pied}</p>
    </div>
  );
}
