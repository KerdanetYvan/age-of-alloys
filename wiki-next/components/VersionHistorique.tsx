import Image from "next/image";
import type { BadgeVersion, ChangelogVersion } from "@/lib/types";
import BadgeDeVersion from "./BadgeDeVersion";
import OngletChangement from "./OngletChangement";

const LIEN_TELECHARGER = "https://www.curseforge.com/minecraft/mc-mods/age-of-alloys/files";

// "2026-10-28" -> "28 octobre 2026". The date is read as UTC so that the time zone never moves the day.
const formaterDate = (date: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));

// One version of the history: the rail with its dot, the title with its badges and the tabs of changes.
export default function VersionHistorique({ entree, badges }: { entree: ChangelogVersion, badges: BadgeVersion[] }) {
  return (
    <article className="flex items-start gap-4 sm:gap-6">
      {/* The rail: a dot in front of the thread that goes down to the next version. */}
      <div className="relative w-6 shrink-0 self-stretch" aria-hidden="true">
        <span className="absolute left-px top-4.75 size-5.5 rounded-full border-3 border-fond bg-cuivre" />
        <span className="absolute inset-x-[11px] bottom-0 top-11 bg-trait" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-6 pb-14">
        <div className="flex min-h-15 flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="font-titre text-[40px] font-bold leading-11 max-md:text-[30px] max-md:leading-9">v{entree.version}</h2>
          {badges.map((badge) => <BadgeDeVersion key={badge} type={badge} historique />)}
          <span className="hidden min-w-px flex-1 sm:block" />
          {entree.date && <p className="text-texte-attenue">{formaterDate(entree.date)}</p>}
          {!entree.dev && (
            <a
              href={LIEN_TELECHARGER}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-[10px] bg-braise px-4 py-2.75 max-md:w-full font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-blanc"
            >
              <Image src="/images/icones/curseforge-blanc.svg" alt="" width={26} height={22} unoptimized />
              Télécharger
              <Image src="/images/icones/lien-externe-blanc.svg" alt="" width={16} height={16} unoptimized />
            </a>
          )}
        </div>
        {entree.added && <OngletChangement type="added" lignes={entree.added} />}
        {entree.changed && <OngletChangement type="changed" lignes={entree.changed} />}
        {entree.fixed && <OngletChangement type="fixed" lignes={entree.fixed} />}
      </div>
    </article>
  );
}
