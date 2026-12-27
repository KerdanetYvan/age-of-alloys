import type { Metadata } from "next";
import PageCredits from "@/components/PageCredits";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { filAriane, metadonnees } from "@/lib/seo";

export const metadata: Metadata = metadonnees("/ressources/credits");

// The address without a prefix shows the latest published version in the header.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={filAriane("/ressources/credits")} />
      <PageCredits version={getLatestPublished().version} />
    </>
  );
}
