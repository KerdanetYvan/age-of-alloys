import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageCommentJouer from "@/components/PageCommentJouer";
import { getVersionParams, lireVersion } from "@/lib/donnees";

export const metadata: Metadata = { title: "Comment jouer · Age of Alloys" };

// One static page per version, at /v0.3.0/demarrer/comment-jouer for example.
export function generateStaticParams() {
  return getVersionParams();
}

// Same as the home page of a version: the route is allowed to block, and stays static.
export const instant = false;

export default async function Page({ params }: PageProps<"/[version]/demarrer/comment-jouer">) {
  const { version: segment } = await params;
  const version = lireVersion(segment);
  if (!version) notFound();

  return <PageCommentJouer version={version} />;
}
