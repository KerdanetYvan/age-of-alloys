import type { Metadata } from "next";
import PageRecettes from "@/components/PageRecettes";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Recettes · Age of Alloys" };

// The address without a prefix shows the latest published version.
export default function Page() {
  return <PageRecettes version={getLatestPublished().version} />;
}
