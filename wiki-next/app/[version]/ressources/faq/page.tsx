import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageFaq from "@/components/PageFaq";
import { getVersionParams, lireVersion } from "@/lib/donnees";

export const metadata: Metadata = { title: "FAQ et assistance · Age of Alloys" };

// One static page per version, at /v0.3.0/ressources/faq for example.
export function generateStaticParams() {
  return getVersionParams();
}

// Same as the home page of a version: the route is allowed to block, and stays static.
export const instant = false;

export default async function Page({ params }: PageProps<"/[version]/ressources/faq">) {
  const { version: segment } = await params;
  const version = lireVersion(segment);
  if (!version) notFound();

  return <PageFaq version={version} />;
}
