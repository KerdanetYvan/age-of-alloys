import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageFonderie from "@/components/PageFonderie";
import { getVersionParams, lireVersion } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonneesVersion } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[version]/contenu/fonderie">): Promise<Metadata> {
  const { version } = await params;
  return metadonneesVersion("/contenu/fonderie", version);
}

// One static page per version, at /v0.3.0/contenu/fonderie for example.
export function generateStaticParams() {
  return getVersionParams();
}

// Same as the home page of a version: the route is allowed to block, and stays static.
export const instant = false;

export default async function Page({ params }: PageProps<"/[version]/contenu/fonderie">) {
  const { version: segment } = await params;
  const version = lireVersion(segment);
  if (!version) notFound();

  return (
    <>
      <DonneesStructurees donnees={donneesPage("/contenu/fonderie", version)} />
      <PageFonderie version={version} />
    </>
  );
}
