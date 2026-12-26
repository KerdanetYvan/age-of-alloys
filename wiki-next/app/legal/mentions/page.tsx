import type { Metadata } from "next";
import PageLegale from "@/components/PageLegale";
import { getLatestPublished, getMentions } from "@/lib/donnees";

export const metadata: Metadata = { title: "Mentions légales · Age of Alloys" };

// The address has no version prefix: the header shows the latest published version, or the reader's choice.
export default function Page() {
  return <PageLegale page={getMentions()} version={getLatestPublished().version} />;
}
