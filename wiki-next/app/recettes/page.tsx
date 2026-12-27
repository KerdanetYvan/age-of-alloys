import type { Metadata } from "next";
import PageRecettes from "@/components/PageRecettes";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/recettes", getLatestPublished().version);
}

// The address without a prefix shows the latest published version.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/recettes", getLatestPublished().version)} />
      <PageRecettes version={getLatestPublished().version} />
    </>
  );
}
