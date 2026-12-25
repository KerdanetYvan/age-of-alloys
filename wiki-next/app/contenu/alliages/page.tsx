import type { Metadata } from "next";
import PageAlliages from "@/components/PageAlliages";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Alliages · Age of Alloys" };

// The address without a prefix shows the latest published version.
export default function Page() {
  return <PageAlliages version={getLatestPublished().version} />;
}
