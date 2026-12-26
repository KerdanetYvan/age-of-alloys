import Image from "next/image";
import type { Specification as SpecificationType } from "@/lib/types";
import Specification from "./Specification";

// One foundry block: its icon, its name and its numbers.
export default function CarteFonderie({ nom, icone, reperes }: { nom: string, icone: string, reperes: SpecificationType[] }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-4">
      <div className="flex items-center gap-4">
        <Image src={icone} alt="" width={64} height={64} unoptimized className="size-16 [image-rendering:pixelated]" />
        <h3 className="font-titre text-[28px] font-semibold leading-8">{nom}</h3>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {reperes.map((repere, index) => (
          <div key={repere.nom} className="flex items-center gap-10">
            {index > 0 && <div className="hidden h-16 w-0.5 bg-trait sm:block" aria-hidden="true" />}
            <Specification {...repere} />
          </div>
        ))}
      </div>
    </div>
  );
}
