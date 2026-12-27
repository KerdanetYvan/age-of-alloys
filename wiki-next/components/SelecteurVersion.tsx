"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { useDeroulement } from "@/lib/useDeroulement";
import { memoriserVersion } from "@/lib/versionChoisie";
import { estSansVersion, lienVersion, sansVersion } from "@/lib/versions";
import { useVersionPage } from "./LienVersion";
import type { VersionRef } from "@/lib/types";
import BadgeDeVersion from "./BadgeDeVersion";

// Open or closed is decided by the header (only one menu can be open at a time).
export default function SelecteurVersion({ versions, ouvert, surChangement }: { versions: VersionRef[], ouvert: boolean, surChangement: (ouvert: boolean) => void }) {
  const listeRef = useRef<HTMLUListElement>(null);
  // The page we are on, without its version: the selector goes to the same page in the chosen version.
  // On a page without a version in its address the selector keeps the page: it only changes the version
  // that the other pages will use.
  const chemin = sansVersion(usePathname());
  const libre = estSansVersion(chemin);
  const page = chemin;
  // The version shown follows the choice, also on a page without a version in its address.
  const { version } = useVersionPage();

  // Opening animation: the list unrolls downward showing only the versions, then to the left
  // to reveal the badges (its right edge stays under the button).
  useDeroulement(listeRef, ouvert, (liste) => {
    // Width that shows the versions only: right edge of the first version label + the row padding.
    const etiquette = liste.querySelector("[data-version]");
    return etiquette ? etiquette.getBoundingClientRect().right - liste.getBoundingClientRect().left + 14 : liste.offsetWidth;
  });

  return (
    // On a phone the list is anchored to the left of the screen (not to the button, which is in the middle):
    // the box is then the header, and the list unrolls toward the right.
    <div className="relative max-md:static">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={ouvert}
        onClick={() => surChangement(!ouvert)}
        className="flex items-center gap-2.5 rounded-[10px] border-2 border-contour bg-surface py-2 pl-3.5 pr-3 shadow-autocollant-petit"
      >
        <span className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte-attenue max-[379px]:hidden">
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
          className="absolute right-0 top-full z-10 mt-2 flex w-max flex-col max-md:left-4 max-md:right-auto max-md:max-w-[calc(100vw-2rem)] rounded-[10px] border-2 border-contour bg-surface py-1.5 shadow-autocollant-petit"
        >
          {versions.map((v) => {
            const courante = v.version === version;
            return (
              <li key={v.version} role="option" aria-selected={courante}>
                {libre ? (
                  <button
                    type="button"
                    onClick={() => { memoriserVersion(v.version); surChangement(false); }}
                    className="flex w-full cursor-pointer items-center gap-2.5 whitespace-nowrap px-3.5 py-1.5 text-left hover:bg-fond"
                  >
                    <LigneVersion v={v} courante={courante} />
                  </button>
                ) : (
                  <Link
                    href={lienVersion(page, v.version, v.badges.includes("latest"))}
                    onClick={() => surChangement(false)}
                    className="flex items-center gap-2.5 whitespace-nowrap px-3.5 py-1.5 hover:bg-fond"
                  >
                    <LigneVersion v={v} courante={courante} />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

// What a row of the list shows: the mark of the current version, its number and its badges.
function LigneVersion({ v, courante }: { v: VersionRef, courante: boolean }) {
  return (
    <>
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
    </>
  );
}
