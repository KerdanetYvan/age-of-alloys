import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Accueil from "@/components/Accueil";
import { getVersion, getVersionParams } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonneesVersion } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[version]">): Promise<Metadata> {
  const { version } = await params;
  return metadonneesVersion("/", version);
}

// One static page per version, at /v0.4.0 for example.
export function generateStaticParams() {
  return getVersionParams();
}

// The whole page depends on the version (header badges and content), so there is no part of it to
// share between links: the route is allowed to block. It stays static: every version is generated at build.
export const instant = false;

export default async function Page({ params }: PageProps<"/[version]">) {
  const { version: segment } = await params;
  // Not a known version (the page is rendered at request time for those): 404.
  const version = getVersion(segment.replace(/^v/, ""));
  if (!version) notFound();

  return (
    <>
      <DonneesStructurees donnees={donneesPage("/", version.version)} />
      <Accueil version={version} />
    </>
  );
}
