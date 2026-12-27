import Image from "next/image";
import type { PremierPas } from "@/lib/types";

// A dark banner: picture on the right fading into a veil, text on the left.
export default function BandeauEtape({ numero, pas }: { numero: number, pas: PremierPas }) {
  return (
    <div className="relative flex min-h-70 items-center overflow-hidden rounded-[14px] border-3 border-contour bg-encre px-6 py-8 shadow-autocollant max-md:py-9 sm:px-14">
      <Image src={pas.image} alt="" fill sizes="(min-width: 1280px) 1120px, 100vw" className="object-cover max-md:hidden" />
      <div className="absolute inset-0 bg-linear-to-r from-[#170f0ded] via-[#170f0dbf] via-50% to-[#170f0d00] to-85% max-md:bg-[linear-gradient(to_right,#0f0a08,#4d2612,#e6661a)]" />
      <div className="relative flex w-full max-w-130 flex-col gap-3">
        <div className="flex items-center gap-3">
          <Image src={pas.icone} alt="" width={32} height={32} unoptimized className="[image-rendering:pixelated]" />
          <p className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-chaleur-5">ÉTAPE {numero}</p>
        </div>
        <h2 className="font-titre text-[32px] font-bold leading-9 text-blanc sm:text-[40px] sm:leading-11">{pas.titre}</h2>
        <p className="text-[#e9e4d8]">{pas.texte}</p>
      </div>
    </div>
  );
}
