import type { Metadata } from "next";
import Accueil from "@/components/Accueil";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/", getLatestPublished().version);
}

// "/" shows the latest published version, not the one in development.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/", getLatestPublished().version)} />
      <Accueil version={getLatestPublished()} />
    </>
  );
}
