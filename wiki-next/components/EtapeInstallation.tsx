import Image from "next/image";
import type { EtapeInstallation as EtapeType } from "@/lib/types";
import IconeMasque from "./IconeMasque";

// One numbered step, with its button on the right when it has one.
export default function EtapeInstallation({ numero, etape, version }: { numero: number, etape: EtapeType, version: string }) {
  const bouton = etape.bouton;
  return (
    <div className="flex flex-col gap-1 py-4.5 max-md:flex-col max-md:items-stretch max-md:gap-4 sm:flex-row sm:items-center sm:gap-6">
      <div className="flex min-w-0 flex-1 items-start gap-4.5">
        <span className="flex size-9.5 shrink-0 items-center justify-center rounded-[11px] pt-px border-2 border-contour bg-braise font-rustre text-[22px] font-bold leading-7 text-blanc">
          {numero}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="font-rustre text-[22px] font-bold leading-7">{etape.titre}</p>
          <p className="text-[14px] leading-[22px] text-texte-attenue">{etape.texte.replaceAll("{version}", version)}</p>
        </div>
      </div>
      {bouton && (
        <a
          href={bouton.href.replaceAll("{version}", version)}
          {...(bouton.telechargement ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
          className={`flex shrink-0 items-center justify-center gap-2.5 self-start rounded-[10px] px-4 py-2.75 font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] max-sm:ml-14 max-md:ml-0 max-md:self-center sm:self-auto ${
            bouton.principal ? "bg-braise text-blanc" : "bg-trait text-texte"
          }`}
        >
          {/* The secondary button has the text color of the theme: its icons follow it (the white ones of the primary button stay images). */}
          {bouton.principal ? <Image src={bouton.icone} alt="" width={22} height={22} unoptimized /> : <IconeMasque src={bouton.icone} taille={22} />}
          <span className="whitespace-nowrap">{bouton.label}</span>
          {bouton.principal ? <Image src={bouton.iconeDroite} alt="" width={16} height={16} unoptimized /> : <IconeMasque src={bouton.iconeDroite} taille={16} />}
        </a>
      )}
    </div>
  );
}
