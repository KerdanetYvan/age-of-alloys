import type { Metadata } from "next";
import PageHistorique from "@/components/PageHistorique";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Historique des versions · Age of Alloys" };

// The address without a prefix shows the latest published version in the header.
export default function Page() {
  return <PageHistorique version={getLatestPublished().version} />;
}
