import type { Metadata } from "next";
import PageFonderie from "@/components/PageFonderie";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/contenu/fonderie", getLatestPublished().version);
}

// The address without a prefix shows the latest published version.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/contenu/fonderie", getLatestPublished().version)} />
      <PageFonderie version={getLatestPublished().version} />
    </>
  );
}
