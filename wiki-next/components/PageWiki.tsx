import type { ReactNode } from "react";
import { getLatestPublished, getVersionList } from "@/lib/donnees";
import type { Onglet } from "@/lib/types";
import EnTete from "./EnTete";
import { FournisseurVersion } from "./LienVersion";
import PiedDePage from "./PiedDePage";

// Shell of an inner page: compact header, centered content, footer.
export default function PageWiki({ courant, version, espace = "normal", children }: {
  courant: Onglet,
  version: string,
  espace?: "normal" | "large",
  children: ReactNode,
}) {
  return (
    <FournisseurVersion version={version} derniereVersion={getLatestPublished().version} connues={getVersionList().map((v) => v.version)}>
    <div className="bg-fond">
      <EnTete compact courant={courant} versions={getVersionList()} />
      <main
        className={`mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-10 sm:px-10 lg:px-20 lg:pb-24 lg:pt-16 ${
          espace === "large" ? "gap-16 lg:gap-22" : "gap-14"
        }`}
      >
        {children}
      </main>
      <PiedDePage />
    </div>
    </FournisseurVersion>
  );
}
