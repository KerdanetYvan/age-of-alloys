import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageInstallation from "@/components/PageInstallation";
import { getVersionParams, lireVersion } from "@/lib/donnees";

export const metadata: Metadata = { title: "Installation · Age of Alloys" };

// One static page per version, at /v0.3.0/demarrer/installation for example.
export function generateStaticParams() {
  return getVersionParams();
}

// Same as the home page of a version: the route is allowed to block, and stays static.
export const instant = false;

export default async function Page({ params }: PageProps<"/[version]/demarrer/installation">) {
  const { version: segment } = await params;
  const version = lireVersion(segment);
  if (!version) notFound();

  return <PageInstallation version={version} />;
}
