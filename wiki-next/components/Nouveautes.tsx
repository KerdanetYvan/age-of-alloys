import type { ReactNode } from "react";
import TitreDeSection from "./TitreDeSection";

export default function Nouveautes({ titre, accroche, children }: { titre: string, accroche: string, children: ReactNode }) {
  return (
    // The band goes edge to edge; its content is centred and capped at 1280px.
    <section className="border-y-5 border-cuivre bg-linear-to-r from-[#24130d] to-[#66260f] text-blanc">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-10 sm:px-10 md:py-16 lg:px-20">
        <TitreDeSection titre={titre} />
        <p className="opacity-85">{accroche}</p>
        {/* Stacked on small screens, side by side from tablet size up. */}
        <div className="flex flex-col gap-8 pt-2 md:flex-row md:gap-0">{children}</div>
      </div>
    </section>
  );
}
