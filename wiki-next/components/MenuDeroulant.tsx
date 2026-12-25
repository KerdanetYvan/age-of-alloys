import Link from "next/link";
import type { LienMenu } from "@/lib/types";

// The panel under a tab of the header (mockup "Nav/Menu"). The parent positions it.
export default function MenuDeroulant({ liens, surChoix }: { liens: LienMenu[], surChoix: () => void }) {
  return (
    <ul className="flex w-70 flex-col gap-1 rounded-xl border-3 border-contour bg-surface px-3 py-3.5 shadow-autocollant">
      {liens.map((lien) => (
        <li key={lien.href}>
          <Link
            href={lien.href}
            onClick={surChoix}
            className="block rounded-lg px-3 py-2.25 text-[17px] font-semibold leading-[27px] text-texte hover:bg-chaleur-5 hover:text-contour focus-visible:bg-chaleur-5 focus-visible:text-contour"
          >
            {lien.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
