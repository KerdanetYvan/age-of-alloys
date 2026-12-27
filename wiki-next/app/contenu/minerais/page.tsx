import type { Metadata } from "next";
import PageMinerais from "@/components/PageMinerais";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/contenu/minerais", getLatestPublished().version);
}

// The address without a prefix shows the latest published version.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/contenu/minerais", getLatestPublished().version)} />
      <PageMinerais version={getLatestPublished().version} />
    </>
  );
}
