export default function TitreDeSection({ titre }: { titre: string }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <h2 className="font-titre text-[40px] font-bold leading-11 max-md:text-[32px] max-md:leading-9">
        {titre}
      </h2>
      {/* Ornement Fibonacci: widths 1,1,2,3,5,8 (x6px), copper getting more opaque */}
      <div className="flex items-end gap-[3px]" aria-hidden="true">
        <div className="size-[6px] bg-cuivre opacity-30" />
        <div className="size-[6px] bg-cuivre opacity-[0.42]" />
        <div className="h-[6px] w-[12px] bg-cuivre opacity-[0.56]" />
        <div className="h-[6px] w-[18px] bg-cuivre opacity-70" />
        <div className="h-[6px] w-[30px] bg-cuivre opacity-85" />
        <div className="h-[6px] w-[48px] bg-cuivre" />
      </div>
    </div>
  );
}
