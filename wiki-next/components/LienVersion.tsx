"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, type ComponentProps, type ReactNode } from "react";
import { memoriserVersion, useVersionChoisie } from "@/lib/versionChoisie";
import { estSansVersion, lienVersion } from "@/lib/versions";

// The version a page is shown for, and whether it is the latest published one.
const Contexte = createContext({ version: "", derniere: true });

// `version`: the one of the address. On a page without a version in its address, the version the reader chose
// on the other pages wins (when it exists): the page stays the same, the links and the selector follow the choice.
export function FournisseurVersion({ version, derniereVersion, connues, children }: { version: string, derniereVersion: string, connues: string[], children: ReactNode }) {
  const libre = estSansVersion(usePathname());
  const choisie = useVersionChoisie();
  const effective = libre && choisie && connues.includes(choisie) ? choisie : version;

  // A page with a version in its address is the reader's choice: the others will follow it.
  useEffect(() => {
    if (!libre) memoriserVersion(version);
  }, [libre, version]);

  return <Contexte value={{ version: effective, derniere: effective === derniereVersion }}>{children}</Contexte>;
}

// A Link that stays in the version of the page it is on.
export default function LienVersion({ href, ...reste }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { version, derniere } = useContext(Contexte);
  return <Link href={lienVersion(href, version, derniere)} {...reste} />;
}

// The version of the page and its "latest" flag, for the places that build a link by hand.
export function useVersionPage() {
  return useContext(Contexte);
}
