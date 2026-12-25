import { notFound } from "next/navigation";
import Accueil from "@/components/Accueil";
import { getChangelog, getVersion } from "@/lib/donnees";

// One static page per version, at /v0.4.0 for example.
export function generateStaticParams() {
  return getChangelog().map((entree) => ({ version: `v${entree.version}` }));
}

export default async function Page({ params }: PageProps<"/[version]">) {
  const { version: segment } = await params;
  // Not a known version (the page is rendered at request time for those): 404.
  const version = getVersion(segment.replace(/^v/, ""));
  if (!version) notFound();

  return <Accueil version={version} />;
}
