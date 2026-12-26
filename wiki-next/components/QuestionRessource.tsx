import Image from "next/image";
import type { QuestionRessource as Question } from "@/lib/types";
import LienTexte from "./LienTexte";

// A question that opens on click: a <details>, so the keyboard works without any JavaScript.
export default function QuestionRessource({ question, reponse, lien }: Question) {
  return (
    <details className="group border-b-[1.5px] border-trait py-4.5">
      <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1 text-[17px] font-semibold leading-[27px]">{question}</span>
        <Image src="/images/icones/chevron-ferme.svg" alt="" width={16} height={16} unoptimized className="shrink-0 group-open:hidden" />
        <Image src="/images/icones/chevron-ouvert.svg" alt="" width={16} height={16} unoptimized className="hidden shrink-0 group-open:block" />
      </summary>
      <div className="mt-3 flex flex-col items-start gap-3">
        <p className="text-texte-attenue">{reponse}</p>
        {lien && <LienTexte lien={lien} />}
      </div>
    </details>
  );
}
