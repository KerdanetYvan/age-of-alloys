import Image from "next/image";

export type EtapeChaine = { label: string; image: string };

// The four steps from the ore to the alloy, linked by arrows.
export default function ChaineAlliage({ etapes }: { etapes: EtapeChaine[] }) {
  return (
    <div className="flex items-start justify-center gap-2 sm:gap-4.5">
      {etapes.map((etape, index) => (
        <div key={etape.label} className="flex items-start gap-2 sm:gap-4.5">
          {index > 0 && (
            <span className="flex h-16 items-center font-rustre text-[22px] font-bold text-cuivre sm:h-21" aria-hidden="true">→</span>
          )}
          {/* On a phone the column keeps the width of its box: a long translated label wraps instead of widening the row. */}
          <div className="flex w-16 flex-col items-center gap-2.5 sm:w-auto">
            <div className="flex size-16 items-center justify-center rounded-[14px] border-2 border-contour bg-surface shadow-autocollant-petit sm:size-21">
              <Image src={etape.image} alt="" width={52} height={52} unoptimized className="size-9 [image-rendering:pixelated] sm:size-13" />
            </div>
            <span className="break-words text-center font-rustre text-[11px] font-bold leading-4 tracking-[0.02em] sm:text-[14px] sm:tracking-[0.06em]">{etape.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
