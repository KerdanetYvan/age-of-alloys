import type { Metadata } from "next";
import PageCommentJouer from "@/components/PageCommentJouer";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/demarrer/comment-jouer", getLatestPublished().version);
}

// The address without a prefix shows the latest published version.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/demarrer/comment-jouer", getLatestPublished().version)} />
      <PageCommentJouer version={getLatestPublished().version} />
    </>
  );
}
