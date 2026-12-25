import Image from "next/image";
import type { ReactNode } from "react";
import EncartInfo from "./EncartInfo";
import JaugeDeChaleur from "./JaugeDeChaleur";

// Top of a "Contenu du mod" page: title, intro and notice on the left, a picture on the right.
export default function EnTetePageContenu({ titre, texte, encart, image }: { titre: string, texte: string, encart?: ReactNode, image: string }) {
  return (
    <header className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
      <div className="flex max-w-166 flex-col items-start gap-5">
        <h1 className="font-titre text-[48px] font-bold leading-[56px] sm:text-[64px] sm:leading-16">{titre}</h1>
        <JaugeDeChaleur />
        <p className="text-texte-attenue">{texte}</p>
        {encart && <EncartInfo>{encart}</EncartInfo>}
      </div>
      <div className="relative h-60 w-full shrink-0 overflow-hidden rounded-[14px] border-3 border-contour shadow-autocollant sm:h-75 lg:w-100">
        <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
      </div>
    </header>
  );
}
