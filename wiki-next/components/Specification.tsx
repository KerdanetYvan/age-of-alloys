import type { Specification as SpecificationType } from "@/lib/types";

export default function Specification({ nom, valeur, detail }: SpecificationType) {
  return (
    <div className="flex flex-col items-center gap-0.5 text-center">
      <p className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-cuivre">{nom}</p>
      <p className="font-titre text-[40px] font-bold leading-11 max-md:text-[30px] max-md:leading-9">{valeur}</p>
      <p className="text-[12px] font-medium leading-4 text-texte-attenue">{detail}</p>
    </div>
  );
}
