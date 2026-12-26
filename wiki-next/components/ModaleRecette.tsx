"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CarteRecette, GroupeRecette } from "@/lib/types";
import BadgeType from "./BadgeType";
import FenetreRecette from "./FenetreRecette";
import LienVersion from "./LienVersion";

// The detail of a recipe in a native <dialog>: Escape, the cross and a click on the veil close it.
export default function ModaleRecette({ carte, onFermer }: { carte: GroupeRecette, onFermer: () => void }) {
  const dialogue = useRef<HTMLDialogElement>(null);

  // Set when the code closes the dialog itself (page hidden by the cache): that close is not the reader's.
  const fermetureInterne = useRef(false);

  // The cache of the pages hides a page without unmounting it, then runs the effects again when it comes back:
  // the dialog is closed when the page is hidden and opened again when it is shown.
  useEffect(() => {
    const d = dialogue.current;
    if (!d) return;
    if (d.open) {
      fermetureInterne.current = true;
      d.close();
    }
    d.showModal();
    return () => {
      if (d.open) {
        fermetureInterne.current = true;
        d.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogue}
      onClose={() => { if (fermetureInterne.current) fermetureInterne.current = false; else onFermer(); }}
      onClick={(e) => { if (e.target === dialogue.current) dialogue.current?.close(); }}
      aria-labelledby="titre-modale"
      className="m-auto max-h-[calc(100dvh-2rem)] w-200 max-w-[calc(100vw-2rem)] overflow-hidden open:flex open:flex-col rounded-2xl border-3 border-contour bg-surface p-0 text-texte shadow-autocollant backdrop:bg-contour/50"
    >
      <div className="flex shrink-0 items-center gap-4 py-5 pl-5 pr-4 sm:pl-7 sm:pr-6">
        <Image src={carte.image} alt="" width={56} height={56} unoptimized className="size-14 shrink-0 [image-rendering:pixelated]" />
        <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
          <h2 id="titre-modale" className="font-titre text-[28px] font-semibold leading-8">{carte.nom}</h2>
          <div className="flex flex-wrap gap-1.5">
            {carte.types.map((type) => <BadgeType key={type.kind} kind={type.kind} nom={type.nomType} />)}
          </div>
        </div>
        <button
          type="button"
          aria-label="Fermer"
          onClick={() => dialogue.current?.close()}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-2 border-contour text-[17px] font-semibold hover:bg-fond"
        >
          ✕
        </button>
      </div>
      <div className="h-0.5 shrink-0 bg-trait" />
      {/* Only this part scrolls: the header stays in place and the scrollbar is clipped by the rounded corners. */}
      <div className="min-h-0 flex-1 overflow-y-auto">
      {carte.variantes.map((variante, index) => (
        <div key={variante.id} className={index > 0 ? "border-t-2 border-trait" : ""}>
          <Variante variante={variante} avecType={carte.variantes.length > 1} />
        </div>
      ))}
      </div>
    </dialog>
  );
}

// One way to get the item: its window on the left, its details on the right.
function Variante({ variante, avecType }: { variante: CarteRecette, avecType: boolean }) {
  return (
    <div className="flex flex-col gap-8 p-5 sm:p-7 md:flex-row md:items-start">
      <FenetreRecette carte={variante} />
      <div className="flex min-w-0 flex-1 flex-col gap-3.5">
        {avecType && <div className="flex"><BadgeType kind={variante.kind} nom={variante.nomType} /></div>}
        {variante.details.map((detail) => (
          <div key={detail.nom} className="flex items-center gap-4 border-b border-trait pb-2.5">
            <p className="w-32.5 shrink-0 text-[14px] leading-[22px] text-texte-attenue">{detail.nom}</p>
            <p className="min-w-0 flex-1 text-[17px] font-semibold leading-[27px]">{detail.valeur}</p>
          </div>
        ))}
        {variante.note && <p className="text-[14px] leading-[22px] text-texte-attenue">{variante.note}</p>}
        {variante.lien && (
          <LienVersion href={variante.lien.href} className="w-full text-right text-[17px] font-semibold leading-[27px] text-cuivre hover:underline">
            {variante.lien.texte} →
          </LienVersion>
        )}
      </div>
    </div>
  );
}
