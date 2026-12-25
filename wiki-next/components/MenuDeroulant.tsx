"use client";

import LienVersion from "./LienVersion";
import { useRef } from "react";
import { useDeroulement } from "@/lib/useDeroulement";
import type { LienMenu } from "@/lib/types";

// The panel under a tab of the header (mockup "Nav/Menu"). The parent positions it.
export default function MenuDeroulant({ liens, surChoix }: { liens: LienMenu[], surChoix: () => void }) {
  const listeRef = useRef<HTMLDivElement>(null);
  // Same opening as the version selector: down first, then wider (the left edge stays under the tab).
  useDeroulement(listeRef, true, (liste) => liste.offsetWidth * 0.55);

  return (
    // The animated box has no padding (it could not shrink below it): the padding and the fixed width
    // are on the inner list, so the content never reflows while the box grows.
    <div ref={listeRef} className="w-70 rounded-xl border-3 border-contour bg-surface shadow-autocollant">
      <ul className="flex w-68.5 flex-col gap-1 px-3 py-3.5">
        {liens.map((lien) => (
          <li key={lien.href}>
            <LienVersion
              href={lien.href}
              onClick={surChoix}
              className="block whitespace-nowrap rounded-lg px-3 py-2.25 text-[17px] font-semibold leading-[27px] text-texte hover:bg-chaleur-5 hover:text-contour focus-visible:bg-chaleur-5 focus-visible:text-contour"
            >
              {lien.label}
            </LienVersion>
          </li>
        ))}
      </ul>
    </div>
  );
}
