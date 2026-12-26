import type { Metadata } from "next";
import PageFonderie from "@/components/PageFonderie";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Fonderie · Age of Alloys" };

// The address without a prefix shows the latest published version.
export default function Page() {
  return <PageFonderie version={getLatestPublished().version} />;
}
