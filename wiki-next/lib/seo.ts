import type { Metadata, MetadataRoute } from "next";
import seoJson from "@/data/seo.json";
import { getChangelog, getLatestPublished, getVersion, lireVersion } from "./donnees";

// Everything the search engines and the link previews read: titles, descriptions, canonical addresses,
// robots rules, the sitemap. The texts live in data/seo.json, one entry per route.
export const URL_SITE = "https://age-of-alloys.soblitow.com";
const NOM_SITE = "Age of Alloys";

// The picture shown when a link is shared (it is already in the site, no extra file).
const IMAGE_PARTAGE = {
  url: "/images/accueil/bloc-1-metaux.png",
  width: 1280,
  height: 720,
  alt: "Les lingots d'Age of Alloys",
};

type EntreeSeo = { titre: string, description: string, version: boolean };
const entrees: Record<string, EntreeSeo> = seoJson;

// "/" and the routes of the file, split by whether their content depends on the version.
export const ROUTES_VERSIONNEES = Object.keys(entrees).filter((route) => entrees[route].version);
export const ROUTES_SANS_VERSION = Object.keys(entrees).filter((route) => !entrees[route].version);

// The address of a page. The latest published version has the plain address ("/recettes"), the others a
// prefix ("/v0.3.0/recettes"). A route without version is always plain.
export function adresse(route: string, version?: string): string {
  if (!version || version === getLatestPublished().version) return route;
  return route === "/" ? `/v${version}` : `/v${version}${route}`;
}

// The metadata of a page. `version` is given for the pages whose content depends on it (also for the plain
// address of the latest version, so that its title says which version it shows).
export function metadonnees(route: string, version?: string): Metadata {
  const entree = entrees[route];
  const enDeveloppement = version ? getVersion(version)?.dev === true : false;

  const titre = !version
    ? `${entree.titre} · ${NOM_SITE}`
    : route === "/"
      ? `${NOM_SITE} v${version} · Wiki du mod Minecraft`
      : `${entree.titre} · v${version} · ${NOM_SITE}`;
  const description = version ? `${entree.description} Version ${version}.` : entree.description;
  // One canonical address per content: the plain one for the latest version, the prefixed one for the others.
  const canonique = adresse(route, version);

  return {
    title: titre,
    description,
    alternates: { canonical: canonique },
    // The version in preparation is not playable yet: it stays out of the search engines until it is published.
    robots: enDeveloppement ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: NOM_SITE,
      locale: "fr_FR",
      title: titre,
      description,
      url: canonique,
      images: [IMAGE_PARTAGE],
    },
    twitter: { card: "summary_large_image", title: titre, description, images: [IMAGE_PARTAGE.url] },
  };
}

// Same, for the routes of the [version] segment ("v0.3.0"). An unknown version is a 404: nothing to describe.
export function metadonneesVersion(route: string, segment: string): Metadata {
  const version = lireVersion(segment);
  return version ? metadonnees(route, version) : {};
}

// Who publishes the site. No e-mail on purpose: it is already in the legal notice, and a structured block
// is the easiest place for a robot to collect it. Add the CurseForge and Modrinth pages to `sameAs` when
// they are public (ticket #206).
const EDITEUR = {
  "@type": "Person",
  name: "Yvan Kerdanet",
  url: "https://kerdanetyvan.dev",
  sameAs: ["https://github.com/KerdanetYvan"],
};

const ID_SITE = `${URL_SITE}/#site`;

// The date a page was last updated: the date of the version it shows, or of the latest published version for
// the pages that do not depend on a version. Nothing for the version in preparation (it has no date yet).
function dateDeModification(version?: string): string | undefined {
  const entree = version ? getVersion(version) : getLatestPublished();
  return entree && !entree.dev ? entree.date : undefined;
}

// The structured data of a page (JSON-LD): the breadcrumb (the home page of the version, then the page itself)
// and the page with its language, its site and its update date.
export function donneesPage(route: string, version?: string) {
  const elements = [{ nom: "Accueil", url: adresse("/", version) }];
  if (route !== "/") elements.push({ nom: entrees[route].titre, url: adresse(route, version) });
  const dateModified = dateDeModification(version);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: elements.map((element, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: element.nom,
          item: `${URL_SITE}${element.url}`,
        })),
      },
      {
        "@type": "WebPage",
        name: entrees[route].titre,
        url: `${URL_SITE}${adresse(route, version)}`,
        inLanguage: "fr",
        isPartOf: { "@type": "WebSite", "@id": ID_SITE, url: URL_SITE },
        ...(dateModified ? { dateModified } : {}),
      },
    ],
  };
}

export const donneesSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": ID_SITE,
  name: NOM_SITE,
  url: URL_SITE,
  inLanguage: "fr",
  description: "Wiki du mod Minecraft Age of Alloys",
  publisher: EDITEUR,
  author: EDITEUR,
};

// The sitemap lists every published version (not the one in preparation), each page once: the latest version
// at its plain address, the others at their prefixed address.
export function plan(): MetadataRoute.Sitemap {
  const publiees = getChangelog().filter((entree) => !entree.dev);
  const pages: MetadataRoute.Sitemap = [];

  for (const entree of publiees) {
    for (const route of ROUTES_VERSIONNEES) {
      pages.push({
        url: `${URL_SITE}${adresse(route, entree.version)}`,
        lastModified: entree.date,
      });
    }
  }
  for (const route of ROUTES_SANS_VERSION) pages.push({ url: `${URL_SITE}${route}` });
  return pages;
}

// The text of /llms.txt: what the site is and where its pages are, for the tools that read it.
export function texteLlms(): string {
  const version = getLatestPublished().version;
  const lien = (route: string) => `- [${entrees[route].titre}](${URL_SITE}${route}) : ${entrees[route].description}`;
  return [
    `# ${NOM_SITE}`,
    "",
    "> Wiki du mod Minecraft Age of Alloys (Forge 1.20.1) : minerais, alliages, fonderie, objets, armures et recettes. Le site est en français ; les autres langues sont traduites automatiquement dans le navigateur.",
    "",
    `La version courante du mod est la ${version}. Chaque version a ses pages, à l'adresse /v<version>/ (par exemple ${URL_SITE}/v0.3.0/recettes). Les adresses sans préfixe montrent la dernière version.`,
    "",
    "## Démarrer",
    lien("/demarrer/installation"),
    lien("/demarrer/comment-jouer"),
    "",
    "## Contenu du mod",
    lien("/contenu/minerais"),
    lien("/contenu/alliages"),
    lien("/contenu/fonderie"),
    lien("/contenu/objets"),
    lien("/recettes"),
    "",
    "## Ressources",
    lien("/ressources/historique"),
    lien("/ressources/faq"),
    lien("/ressources/credits"),
    "",
    "## Code source",
    "- [Dépôt GitHub](https://github.com/KerdanetYvan/age-of-alloys) : le code du mod et du wiki.",
    "",
  ].join("\n");
}
