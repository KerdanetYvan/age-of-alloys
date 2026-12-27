import type { Metadata } from "next";
import PageAlliages from "@/components/PageAlliages";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/contenu/alliages", getLatestPublished().version);
}

// The address without a prefix shows the latest published version.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/contenu/alliages", getLatestPublished().version)} />
      <PageAlliages version={getLatestPublished().version} />
    </>
  );
}
