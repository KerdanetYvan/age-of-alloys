import Image from "next/image";

export default function GroupeNouveautes({ titre, glyphe, puces, separe }: { titre: string, glyphe: string, puces: string[], separe: boolean }) {
  return (
    <div
      className={`flex flex-1 flex-col gap-4.5 ${
        separe
          ? "border-t border-blanc/22 pt-8 md:border-t-0 md:border-l md:px-9 md:pt-0"
          : "md:pr-9"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl border-2 border-contour bg-braise">
          <Image src={glyphe} alt="" width={26} height={26} />
        </div>
        <h3 className="font-titre text-[28px] font-semibold leading-8">
          {titre}
        </h3>
      </div>
      <ul className="ml-6 list-disc">
        {puces.map((puce) => (
          <li key={puce}>{puce}</li>
        ))}
      </ul>
    </div>
  );
}
