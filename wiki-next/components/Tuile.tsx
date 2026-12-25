import Image from "next/image";
import LienVersion from "./LienVersion";

export default function Tuile({ titre, description, icone, href }: { titre: string, description: string, icone: string, href: string }) {
  return (
    <LienVersion
      href={href}
      className="flex flex-1 items-center gap-4 rounded-[14px] border-2 border-contour bg-surface py-4 pl-4 pr-4.5 shadow-autocollant-petit"
    >
      <div className="flex size-16 shrink-0 items-center justify-center rounded-[10px] border-2 border-trait bg-fond">
        <Image src={icone} alt="" width={40} height={40} unoptimized />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="font-rustre text-[22px] font-bold leading-7">
          {titre}
        </span>
        <span className="text-[14px] leading-[22px] text-texte-attenue">
          {description}
        </span>
      </div>
    </LienVersion>
  );
}
