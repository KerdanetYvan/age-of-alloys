import type { Metadata } from "next";
import PageMinerais from "@/components/PageMinerais";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Minerais · Age of Alloys" };

// The address without a prefix shows the latest published version.
export default function Page() {
  return <PageMinerais version={getLatestPublished().version} />;
}
