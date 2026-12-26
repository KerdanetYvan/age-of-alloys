import type { Metadata } from "next";
import PageFaq from "@/components/PageFaq";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "FAQ et assistance · Age of Alloys" };

// The address without a prefix shows the latest published version in the header.
export default function Page() {
  return <PageFaq version={getLatestPublished().version} />;
}
