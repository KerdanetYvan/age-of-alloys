import type { Metadata } from "next";
import PageLegale from "@/components/PageLegale";
import { getLatestPublished, getConfidentialite } from "@/lib/donnees";

export const metadata: Metadata = { title: "Politique de confidentialité · Age of Alloys" };

// The address has no version prefix: the header shows the latest published version, or the reader's choice.
export default function Page() {
  return <PageLegale page={getConfidentialite()} version={getLatestPublished().version} />;
}
