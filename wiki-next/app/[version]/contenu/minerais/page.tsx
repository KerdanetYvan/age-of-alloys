import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageMinerais from "@/components/PageMinerais";
import { getVersionParams, lireVersion } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonneesVersion } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[version]/contenu/minerais">): Promise<Metadata> {
  const { version } = await params;
  return metadonneesVersion("/contenu/minerais", version);
}

// One static page per version, at /v0.3.0/contenu/minerais for example.
export function generateStaticParams() {
  return getVersionParams();
}

// Same as the home page of a version: the route is allowed to block, and stays static.
export const instant = false;

export default async function Page({ params }: PageProps<"/[version]/contenu/minerais">) {
  const { version: segment } = await params;
  const version = lireVersion(segment);
  if (!version) notFound();

  return (
    <>
      <DonneesStructurees donnees={donneesPage("/contenu/minerais", version)} />
      <PageMinerais version={version} />
    </>
  );
}
