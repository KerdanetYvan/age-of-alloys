import Image from "next/image";
import type { ReactNode } from "react";

export default function EncartInfo({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3.5 rounded-xl bg-encart-info-fond px-5.5 py-4">
      <Image src="/images/demarrer/icone-info.svg" alt="" width={22} height={22} className="shrink-0" />
      <p className="text-texte">{children}</p>
    </div>
  );
}
