import type { Metadata } from "next";
import PageCredits from "@/components/PageCredits";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Crédits et licence · Age of Alloys" };

// The address without a prefix shows the latest published version in the header.
export default function Page() {
  return <PageCredits version={getLatestPublished().version} />;
}
