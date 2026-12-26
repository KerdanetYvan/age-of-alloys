import type { Metadata } from "next";
import PageObjets from "@/components/PageObjets";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Objets et armures · Age of Alloys" };

// The address without a prefix shows the latest published version.
export default function Page() {
  return <PageObjets version={getLatestPublished().version} />;
}
