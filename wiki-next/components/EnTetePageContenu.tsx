import Image from "next/image";
import type { ReactNode } from "react";
import EncartInfo from "./EncartInfo";
import JaugeDeChaleur from "./JaugeDeChaleur";

// Top of a "Contenu du mod" page: title, intro and notice on the left, a picture on the right.
// `recadrage`: when the picture is a larger image of which the mockup shows only a part, its size and position
// inside the frame, in percent of the frame. `basse`: a 190 px frame instead of 300 px.
export type Recadrage = { width: string, height: string, left: string, top: string };

export default function EnTetePageContenu({ titre, texte, encart, image, recadrage, basse = false }: { titre: string, texte: string, encart?: ReactNode, image: string, recadrage?: Recadrage, basse?: boolean }) {
  return (
    <header className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
      <div className="flex max-w-166 flex-col items-start gap-5">
        <h1 className="font-titre text-[48px] font-bold leading-[56px] sm:text-[64px] sm:leading-16">{titre}</h1>
        <JaugeDeChaleur />
        <p className="text-texte-attenue">{texte}</p>
        {encart && <EncartInfo>{encart}</EncartInfo>}
      </div>
      <div className={`relative w-full shrink-0 overflow-hidden rounded-[14px] border-3 border-contour shadow-autocollant lg:w-100 ${basse ? "h-40 sm:h-47.5" : "h-60 sm:h-75"}`}>
        {recadrage ? (
          <Image src={image} alt="" width={1280} height={720} priority sizes="(min-width: 1024px) 711px, 178vw" className="absolute max-w-none" style={recadrage} />
        ) : (
          <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
        )}
      </div>
    </header>
  );
}
