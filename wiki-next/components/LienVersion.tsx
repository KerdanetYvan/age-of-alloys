"use client";

import Link from "next/link";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { lienVersion } from "@/lib/versions";

// The version a page is shown for, and whether it is the latest published one.
const Contexte = createContext({ version: "", derniere: true });

export function FournisseurVersion({ version, derniere, children }: { version: string, derniere: boolean, children: ReactNode }) {
  return <Contexte value={{ version, derniere }}>{children}</Contexte>;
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
