"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { VersionRef } from "@/lib/types";
import BadgeDeVersion from "./BadgeDeVersion";

export default function SelecteurVersion({ version, versions }: { version: string, versions: VersionRef[] }) {
  const [ouvert, setOuvert] = useState(false);
  const racineRef = useRef<HTMLDivElement>(null);
  const listeRef = useRef<HTMLUListElement>(null);

  // Close on a click outside or on Escape.
  useEffect(() => {
    if (!ouvert) return;
    const surClic = (e: MouseEvent) => {
      if (!racineRef.current?.contains(e.target as Node)) setOuvert(false);
    };
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(false);
    };
    document.addEventListener("mousedown", surClic);
    document.addEventListener("keydown", surTouche);
    return () => {
      document.removeEventListener("mousedown", surClic);
      document.removeEventListener("keydown", surTouche);
    };
  }, [ouvert]);

  // Opening animation: the list first unrolls downward showing only the versions,
  // then unrolls to the left to reveal the badges (its right edge stays under the button).
  useLayoutEffect(() => {
    const liste = listeRef.current;
    if (!ouvert || !liste) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const largeurPleine = liste.offsetWidth;
    const hauteurPleine = liste.offsetHeight;
    // Width that shows the versions only: right edge of the first version label + the row padding.
    const etiquette = liste.querySelector("[data-version]");
    const largeurVersions = etiquette
      ? etiquette.getBoundingClientRect().right - liste.getBoundingClientRect().left + 14
      : largeurPleine;

    liste.style.overflow = "hidden";
    const animation = liste.animate(
      [
        { width: `${largeurVersions}px`, height: "0px" },
        { width: `${largeurVersions}px`, height: `${hauteurPleine}px`, offset: 0.5 },
        { width: `${largeurPleine}px`, height: `${hauteurPleine}px` },
      ],
      { duration: 500, easing: "ease-out" },
    );
    // Overflow is visible again afterwards so that the tooltips are not clipped.
    animation.onfinish = animation.oncancel = () => {
      liste.style.overflow = "";
    };
    return () => animation.cancel();
  }, [ouvert]);

  return (
    <div ref={racineRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={ouvert}
        onClick={() => setOuvert(!ouvert)}
        className="flex items-center gap-2.5 rounded-[10px] border-2 border-contour bg-surface py-2 pl-3.5 pr-3 shadow-autocollant-petit"
      >
        <span className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte-attenue">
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
                {/* The latest published version lives at "/", the others at "/v<version>". */}
                <Link
                  href={v.badges.includes("latest") ? "/" : `/v${v.version}`}
                  onClick={() => setOuvert(false)}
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
