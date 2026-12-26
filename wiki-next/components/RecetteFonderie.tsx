import Image from "next/image";

import type { CaseRecette } from "@/lib/types";

export type { CaseRecette };

// The window of the foundry with its items: up to four ingredients, the fuel and the result.
export default function RecetteFonderie({ titre, ingredients, combustible, resultat, legende, chaleur }: {
  titre: string,
  ingredients: CaseRecette[],
  combustible: CaseRecette,
  resultat: CaseRecette,
  legende: string,
  chaleur: string,
}) {
  // Positions of the slots on the 292 x 128 window, in pixels.
  const places = [[12, 12], [48, 12], [12, 48], [48, 48]];

  return (
    <div className="flex w-full max-w-80 flex-col items-center gap-2.5 border border-trait bg-surface p-3 lg:w-80">
      <p className="font-rustre text-[22px] font-bold leading-7 text-cuivre">{titre}</p>
      <div className="relative h-32 w-73 max-w-full overflow-hidden" role="img" aria-label={legende}>
        <Image src="/images/contenu/fenetre-fonderie.png" alt="" width={512} height={512} unoptimized className="absolute -left-7 -top-5.5 max-w-none [image-rendering:pixelated]" />
        {ingredients.map((c, i) => <Case key={i} {...c} x={places[i][0]} y={places[i][1]} />)}
        <Case {...combustible} x={120} y={84} />
        <Case {...resultat} x={240} y={48} />
      </div>
      <p className="text-center text-[12px] font-medium leading-4 text-texte-attenue">{legende}</p>
      <p className="text-[14px] leading-[22px]">{chaleur}</p>
    </div>
  );
}

function Case({ image, nombre, x, y }: CaseRecette & { x: number, y: number }) {
  return (
    <div className="absolute size-8" style={{ left: x, top: y }}>
      <Image src={image} alt="" width={32} height={32} unoptimized className="size-8 [image-rendering:pixelated]" />
      {nombre !== undefined && (
        <span className="absolute left-0 top-4.75 w-8 text-right text-[14px] leading-[22px] [text-shadow:1px_1px_0_var(--color-surface)]">{nombre}</span>
      )}
    </div>
  );
}
