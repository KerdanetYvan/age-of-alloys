import type { Metadata } from "next";
import PageInstallation from "@/components/PageInstallation";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Installation · Age of Alloys" };

// The address without a prefix shows the latest published version.
export default function Page() {
  return <PageInstallation version={getLatestPublished().version} />;
}
