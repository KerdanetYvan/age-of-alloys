import type { QuestionFaq as QuestionFaqType } from "@/lib/types";

// A <details> element: it opens and closes with the keyboard and without any JavaScript.
export default function QuestionFaq({ question, reponse, ouverte = false }: QuestionFaqType & { ouverte?: boolean }) {
  return (
    <details open={ouverte} className="group border-b-2 border-trait px-1 py-5">
      <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
        <span className="flex-1 font-rustre text-[22px] font-bold leading-7">{question}</span>
        <span aria-hidden="true" className="font-titre text-[28px] font-semibold leading-8 text-cuivre">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <p className="mt-2.5 text-[14px] leading-[22px] text-texte-attenue">{reponse}</p>
    </details>
  );
}
