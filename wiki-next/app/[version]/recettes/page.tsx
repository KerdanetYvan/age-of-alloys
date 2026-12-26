import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageRecettes from "@/components/PageRecettes";
import { getVersionParams, lireVersion } from "@/lib/donnees";

export const metadata: Metadata = { title: "Recettes · Age of Alloys" };

// One static page per version, at /v0.3.0/recettes for example.
export function generateStaticParams() {
  return getVersionParams();
}

// Same as the home page of a version: the route is allowed to block, and stays static.
export const instant = false;

export default async function Page({ params }: PageProps<"/[version]/recettes">) {
  const { version: segment } = await params;
  const version = lireVersion(segment);
  if (!version) notFound();

  return <PageRecettes version={version} />;
}
