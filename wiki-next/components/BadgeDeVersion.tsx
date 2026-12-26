import Image from "next/image";
import type { BadgeVersion } from "@/lib/types";

const badges = {
  dev: { label: "EN DÉVELOPPEMENT", icone: "badge-dev", fond: "bg-chaleur-1 text-blanc" },
  latest: { label: "LATEST", icone: "badge-latest", fond: "bg-cuivre-clair text-blanc" },
  stable: { label: "STABLE", icone: "badge-stable", fond: "bg-etat-stable text-blanc" },
  beta: { label: "BÊTA", icone: "badge-beta", fond: "bg-etat-beta text-etat-beta-texte" },
};

// The colors of the badges in the title of a version of the history page (they differ from the version selector).
const fondsHistorique = {
  dev: "bg-acier text-blanc",
  latest: "bg-cuivre text-blanc",
  stable: "bg-etat-stable text-blanc",
  beta: "bg-badge-beta text-badge-beta-texte",
};

// `compact`: only the icon, the label appears in a tooltip on hover or focus.
// `historique`: the colors of the history page.
export default function BadgeDeVersion({ type, compact = false, historique = false }: { type: BadgeVersion, compact?: boolean, historique?: boolean }) {
  const badge = historique ? { ...badges[type], fond: fondsHistorique[type] } : badges[type];
  const icone = <Image src={`/images/versions/${badge.icone}.svg`} alt="" width={14} height={14} unoptimized />;

  if (compact) {
    return (
      <span
        tabIndex={0}
        role="img"
        aria-label={badge.label}
        className={`group relative inline-flex items-center rounded-lg px-2 py-1.25 ${badge.fond}`}
      >
        {icone}
        <span
          role="tooltip"
          className="pointer-events-none absolute left-1/2 top-full z-20 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border-2 border-contour bg-surface px-2 py-0.5 font-rustre text-[12px] font-medium leading-4 tracking-[0.06em] text-texte opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          {badge.label}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-lg py-1.25 pl-2.5 pr-3 ${badge.fond}`}>
      {icone}
      <span className="whitespace-nowrap font-rustre text-[14px] font-medium leading-4 tracking-[0.06em]">
        {badge.label}
      </span>
    </span>
  );
}
