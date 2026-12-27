import type { Metadata } from "next";
import PageInstallation from "@/components/PageInstallation";
import { getLatestPublished } from "@/lib/donnees";
import DonneesStructurees from "@/components/DonneesStructurees";
import { donneesPage, metadonnees } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return metadonnees("/demarrer/installation", getLatestPublished().version);
}

// The address without a prefix shows the latest published version.
export default function Page() {
  return (
    <>
      <DonneesStructurees donnees={donneesPage("/demarrer/installation", getLatestPublished().version)} />
      <PageInstallation version={getLatestPublished().version} />
    </>
  );
}
