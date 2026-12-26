"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useDeroulement } from "@/lib/useDeroulement";
import { estSansVersion, lienVersion, sansVersion } from "@/lib/versions";
import type { VersionRef } from "@/lib/types";
import BadgeDeVersion from "./BadgeDeVersion";

// Open or closed is decided by the header (only one menu can be open at a time).
export default function SelecteurVersion({ version, versions, ouvert, surChangement }: { version: string, versions: VersionRef[], ouvert: boolean, surChangement: (ouvert: boolean) => void }) {
  const listeRef = useRef<HTMLUListElement>(null);
  // The page we are on, without its version: the selector goes to the same page in the chosen version.
  // A page that does not depend on a version has no other version to go to: the selector leads to the home page of the chosen one.
  const chemin = sansVersion(usePathname());
  const page = estSansVersion(chemin) ? "/" : chemin;

  // Opening animation: the list unrolls downward showing only the versions, then to the left
  // to reveal the badges (its right edge stays under the button).
  useDeroulement(listeRef, ouvert, (liste) => {
    // Width that shows the versions only: right edge of the first version label + the row padding.
    const etiquette = liste.querySelector("[data-version]");
    return etiquette ? etiquette.getBoundingClientRect().right - liste.getBoundingClientRect().left + 14 : liste.offsetWidth;
  });

  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={ouvert}
        onClick={() => surChangement(!ouvert)}
        className="flex items-center gap-2.5 rounded-[10px] border-2 border-contour bg-surface py-2 pl-3.5 pr-3 shadow-autocollant-petit"
      >
        <span className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte-attenue max-sm:hidden">
          VERSION
        </span>
        <span className="text-[17px] font-semibold leading-[27px] text-texte">
          v{version}
        </span>
        <span className="text-[14px] leading-[22px] text-cuivre" aria-hidden="true">
          {ouvert ? "▴" : "▾"}
        </span>
      </button>

      {ouvert && (
        <ul
          ref={listeRef}
          role="listbox"
          aria-label="Version du mod"
          className="absolute right-0 top-full z-10 mt-2 flex w-max flex-col rounded-[10px] border-2 border-contour bg-surface py-1.5 shadow-autocollant-petit"
        >
          {versions.map((v) => {
            const courante = v.version === version;
            return (
              <li key={v.version} role="option" aria-selected={courante}>
                <Link
                  href={lienVersion(page, v.version, v.badges.includes("latest"))}
                  onClick={() => surChangement(false)}
                  className="flex items-center gap-2.5 whitespace-nowrap px-3.5 py-1.5 hover:bg-fond"
                >
                  <span className={`h-1.25 w-2.5 shrink-0 ${courante ? "bg-chaleur-3" : ""}`} aria-hidden="true" />
                  <span data-version className={`shrink-0 text-[17px] leading-[27px] ${courante ? "font-semibold" : ""}`}>
                    v{v.version}
                  </span>
                  {/* Only the most important badge keeps its text; the others are icons with a tooltip. */}
                  <span className="ml-2 flex shrink-0 items-center gap-1.5">
                    {v.badges.map((badge, index) => (
                      <BadgeDeVersion key={badge} type={badge} compact={index > 0} />
                    ))}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
