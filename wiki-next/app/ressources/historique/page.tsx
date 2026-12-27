import type { Metadata } from "next";
import PageHistorique from "@/components/PageHistorique";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export const metadata: Metadata = metadonnees("/ressources/historique");

// The address without a prefix shows the latest published version in the header.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/ressources/historique")} />
      <PageHistorique version={getLatestPublished().version} />
    </>
  );
}
