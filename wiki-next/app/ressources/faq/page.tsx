import type { Metadata } from "next";
import PageFaq from "@/components/PageFaq";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export const metadata: Metadata = metadonnees("/ressources/faq");

// The address without a prefix shows the latest published version in the header.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/ressources/faq")} />
      <PageFaq version={getLatestPublished().version} />
    </>
  );
}
