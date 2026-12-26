import type { ReactNode } from "react";
import JaugeDeChaleur from "./JaugeDeChaleur";

export default function TitrePage({ titre, texte }: { titre: string, texte: ReactNode }) {
  return (
    <header className="flex flex-col items-start gap-3.5">
      <h1 className="font-titre text-[48px] font-bold leading-[56px] sm:text-[64px] sm:leading-16">{titre}</h1>
      <JaugeDeChaleur />
      <p className="max-w-190 text-texte-attenue">{texte}</p>
    </header>
  );
}
