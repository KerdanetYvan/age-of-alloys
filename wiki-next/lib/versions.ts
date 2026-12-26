// The pages that do not depend on a version (resources, legal): they only exist at their plain address.
const PAGES_SANS_VERSION = ["/ressources", "/legal"];

export function estSansVersion(chemin: string): boolean {
  return PAGES_SANS_VERSION.some((racine) => chemin === racine || chemin.startsWith(`${racine}/`));
}

// Link to a page of the wiki as seen in one version. The latest published version keeps the plain
// addresses ("/contenu/minerais"), the others get a prefix ("/v0.3.0/contenu/minerais").
// Addresses that leave the site ("https://...") or stay on the page ("#...") are not touched.
export function lienVersion(href: string, version: string, derniere: boolean): string {
  if (derniere || !href.startsWith("/") || estSansVersion(href)) return href;
  return href === "/" ? `/v${version}` : `/v${version}${href}`;
}

// The opposite: the address of a page without its version prefix ("/v0.3.0/contenu" -> "/contenu").
export function sansVersion(chemin: string): string {
  return chemin.replace(/^\/v\d+(\.\d+)*(?=\/|$)/, "") || "/";
}

// Compare two version numbers like "0.10.0" and "0.9.0", part by part as numbers.
// Comparing them as text would put "0.10.0" before "0.9.0".
// Returns a negative number if a < b, 0 if they are equal, a positive number if a > b.
export function compareVersions(a: string, b: string): number {
  const partsA = a.split(".").map(Number);
  const partsB = b.split(".").map(Number);
  const length = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < length; i++) {
    const difference = (partsA[i] ?? 0) - (partsB[i] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}
