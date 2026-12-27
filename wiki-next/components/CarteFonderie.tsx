import Image from "next/image";
import type { Specification as SpecificationType } from "@/lib/types";
import Specification from "./Specification";

// One foundry block: its icon, its name and its numbers.
export default function CarteFonderie({ nom, icone, reperes }: { nom: string, icone: string, reperes: SpecificationType[] }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-4 max-md:w-full">
      <div className="flex items-center gap-4 max-md:w-full">
        <Image src={icone} alt="" width={64} height={64} unoptimized className="size-16 [image-rendering:pixelated]" />
        <h3 className="font-titre text-[28px] font-semibold leading-8 max-md:min-w-0 max-md:flex-1">{nom}</h3>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 max-md:w-full max-md:flex-nowrap max-md:gap-x-0">
        {reperes.map((repere, index) => (
          <div key={repere.nom} className={`flex items-center gap-10 max-md:min-w-0 max-md:flex-1 max-md:basis-0 max-md:justify-center max-md:gap-0 max-md:px-2 ${index === 1 ? "max-md:border-l-2 max-md:border-trait" : "max-md:border-r-2 max-md:border-transparent"}`}>
            {index > 0 && <div className="hidden h-16 w-0.5 bg-trait sm:block max-md:hidden" aria-hidden="true" />}
            <Specification {...repere} />
          </div>
        ))}
      </div>
    </div>
  );
}
