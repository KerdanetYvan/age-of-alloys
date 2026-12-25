import type { ReactNode } from "react";

// Notice with a tilted "BÊTA" sticker stuck on its top left corner.
export default function EncartBeta({ children }: { children: ReactNode }) {
  return (
    <div className="relative rounded-xl bg-encart-beta-fond px-7 pb-5.5 pt-6 sm:mx-10">
      <span
        aria-hidden="true"
        className="absolute -left-3 -top-5 -rotate-15 rounded-[10px] bg-badge-beta px-5.5 py-2.5 font-rustre text-[21px] font-bold leading-4 tracking-[0.06em] text-badge-beta-texte"
      >
        BÊTA
      </span>
      <p className="text-texte">{children}</p>
    </div>
  );
}
