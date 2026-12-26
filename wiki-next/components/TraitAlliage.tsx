import Image from "next/image";
import type { Trait } from "@/lib/types";

export default function TraitAlliage({ icone, trait }: { icone: string, trait: Trait }) {
  return (
    <div className="flex items-start gap-3.5">
      <Image src={icone} alt="" width={36} height={36} unoptimized className="size-9 shrink-0 [image-rendering:pixelated]" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-[17px] font-semibold leading-[27px]">{trait.title}</p>
        <p className="text-[14px] leading-[22px] text-texte-attenue">{trait.text}</p>
      </div>
    </div>
  );
}
