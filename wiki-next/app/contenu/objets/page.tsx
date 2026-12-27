import type { Metadata } from "next";
import PageObjets from "@/components/PageObjets";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/contenu/objets", getLatestPublished().version);
}

// The address without a prefix shows the latest published version.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/contenu/objets", getLatestPublished().version)} />
      <PageObjets version={getLatestPublished().version} />
    </>
  );
}
