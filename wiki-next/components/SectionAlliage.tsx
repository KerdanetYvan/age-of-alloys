import type { ReactNode } from "react";
import type { Specification as SpecificationType, Trait } from "@/lib/types";
import Specification from "./Specification";
import TitreDeSection from "./TitreDeSection";
import TraitAlliage from "./TraitAlliage";

// One alloy: its three key numbers, the two texts, the recipe picture (on the right or on the left) and its traits.
export default function SectionAlliage({ titre, reperes, real, mod, recette, recetteAGauche, traits, iconeTrait }: {
  titre: string,
  reperes: SpecificationType[],
  real: string,
  mod: string,
  recette: ReactNode,
  recetteAGauche: boolean,
  traits: Trait[],
  iconeTrait: (trait: Trait) => string,
}) {
  return (
    <section className="flex flex-col gap-8">
      <TitreDeSection titre={titre} />

      <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10 max-md:flex-row max-md:flex-wrap max-md:gap-y-5">
        {reperes.map((repere, index) => (
          <div key={repere.nom} className={`flex items-center gap-6 sm:gap-10 max-md:justify-center max-md:gap-0 ${index < 2 ? `max-md:min-w-0 max-md:flex-1 max-md:basis-0 max-md:px-2 ${index === 1 ? "max-md:border-l-2 max-md:border-trait" : "max-md:border-r-2 max-md:border-transparent"}` : "max-md:basis-full max-md:border-t max-md:border-trait max-md:pt-5"}`}>
            {index > 0 && <div className={`hidden h-16 w-0.5 bg-trait sm:block max-md:hidden`} aria-hidden="true" />}
            <Specification {...repere} />
          </div>
        ))}
      </div>

      <div className={`flex flex-col gap-8 lg:items-start lg:gap-16 ${recetteAGauche ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <h3 className="font-rustre text-[22px] font-bold leading-7">Dans la vraie vie</h3>
          <p className="leading-[26px] text-texte-attenue">{real}</p>
          <h3 className="mt-1.5 font-rustre text-[22px] font-bold leading-7">Dans le mod</h3>
          <p className="leading-[26px] text-texte-attenue">{mod}</p>
        </div>
        <div className="flex justify-center lg:justify-start">{recette}</div>
      </div>

      {traits.length > 0 && (
      <div className="flex flex-col gap-4">
        <h3 className="font-rustre text-[22px] font-bold leading-7">Son caractère</h3>
        <div className="grid gap-6 md:grid-cols-2 md:gap-x-14">
          {traits.map((trait) => (
            <TraitAlliage key={trait.title} icone={iconeTrait(trait)} trait={trait} />
          ))}
        </div>
      </div>
      )}
    </section>
  );
}
