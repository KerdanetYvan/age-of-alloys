import type { Metadata } from "next";
import PageCommentJouer from "@/components/PageCommentJouer";
import { getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Comment jouer · Age of Alloys" };

// The address without a prefix shows the latest published version.
export default function Page() {
  return <PageCommentJouer version={getLatestPublished().version} />;
}
