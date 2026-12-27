import type { Metadata } from "next";
import PageLegale from "@/components/PageLegale";
import { getLatestPublished, getMentions } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export const metadata: Metadata = metadonnees("/legal/mentions");

// The address has no version prefix: the header shows the latest published version, or the reader's choice.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/legal/mentions")} />
      <PageLegale page={getMentions()} version={getLatestPublished().version} />
    </>
  );
}
