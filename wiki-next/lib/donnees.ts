import alloysJson from "@/data/alloys.json";
import blocksJson from "@/data/blocks.json";
import changelogJson from "@/data/changelog.json";
import confidentialiteJson from "@/data/confidentialite.json";
import creditsJson from "@/data/credits.json";
import demarrerJson from "@/data/demarrer.json";
import faqJson from "@/data/faq.json";
import itemsJson from "@/data/items.json";
import mentionsJson from "@/data/mentions.json";
import oresJson from "@/data/ores.json";
import recipesJson from "@/data/recipes.json";
import vanillaJson from "@/data/vanilla.json";
import fuelsJson from "@/data/fuels.json";
import fonderieJson from "@/data/fonderie.json";
import materiauxJson from "@/data/materiaux.json";
import objetsJson from "@/data/objets.json";
import referencesJson from "@/data/references.json";
import { compareVersions } from "./versions";
import type { Alloy, AlloyData, BadgeVersion, Block, ChangelogVersion, Credits, Demarrer, Faq, Fonderie, Fuel, FuelData, GroupeMateriaux, Item, Ore, PageLegale, PhrasesObjets, Politique, Recipe, Reference, VanillaItem, Versionne, VersionRef } from "./types";

// Annotating the constant makes TypeScript check every JSON entry against the type.
const changelog: ChangelogVersion[] = changelogJson;

// Newest first, as written in changelog.json.
export function getChangelog(): ChangelogVersion[] {
  return changelog;
}

// The newest version that is not still in development: what "/" shows.
export function getLatestPublished(): ChangelogVersion {
  const publiee = changelog.find((entree) => !entree.dev);
  if (!publiee) throw new Error("changelog.json has no published version");
  return publiee;
}

// The values of the [version] segment for generateStaticParams: one per version, "v0.4.0" style.
export function getVersionParams(): { version: string }[] {
  return changelog.map((entree) => ({ version: `v${entree.version}` }));
}

// The version named by a [version] segment ("v0.4.0"), or undefined if it does not exist.
export function lireVersion(segment: string): string | undefined {
  return getVersion(segment.replace(/^v/, ""))?.version;
}

export function getVersion(id: string): ChangelogVersion | undefined {
  return changelog.find((entree) => entree.version === id);
}

// A version can carry several badges. They are sorted by importance.
function getBadges(entree: ChangelogVersion): BadgeVersion[] {
  const badges: BadgeVersion[] = [];
  if (entree.dev) badges.push("dev");
  if (entree.version === getLatestPublished().version) badges.push("latest");
  if (entree.stable) badges.push("stable");
  if (entree.beta) badges.push("beta");
  return badges;
}

export function getVersionList(): VersionRef[] {
  return changelog.map((entree) => ({ version: entree.version, badges: getBadges(entree) }));
}

// --- Content of a version -------------------------------------------------------------

// Annotating the constants makes TypeScript check every JSON entry against its type.
// The secrets of the mod are declared in the data (field `secret`, so that the checks of the identifiers know them),
// but they are dropped here, as soon as the data is loaded: nothing else in the site can ever see them.
const visible = <T extends { secret?: boolean }>(entrees: T[]) => entrees.filter((entree) => !entree.secret);

const toutItems: Item[] = itemsJson;
const toutBlocks: Block[] = blocksJson;
const secretIds = new Set([...toutItems, ...toutBlocks].filter((entree) => entree.secret).map((entree) => entree.id));
const items = visible(toutItems);
const blocks = visible(toutBlocks);
const vanilla: VanillaItem[] = vanillaJson;
const ores: Ore[] = oresJson;
const alloys: AlloyData[] = alloysJson;
const references: Reference[] = referencesJson;
const phrases: PhrasesObjets = objetsJson;
const materiaux: GroupeMateriaux[] = materiauxJson;
const fuels: FuelData[] = fuelsJson;
const fonderie: Fonderie = fonderieJson;
// A JSON file types its texts as `string`, never as the literals of `kind`: a cast is needed here,
// so the value of `kind` itself is not checked by TypeScript.
const recipes = visible(recipesJson as Recipe[]).filter(
  (recette) => !secretIds.has(recette.result) && !recette.ingredients.some((ingredient) => secretIds.has(ingredient.item)),
);

// An entry exists in a version when it appeared (`since`) and was not removed yet (`until`).
function existsIn(entry: { since: string; until?: string }, version: string): boolean {
  if (compareVersions(entry.since, version) > 0) return false;
  return entry.until === undefined || compareVersions(version, entry.until) <= 0;
}

export function getItems(version: string): Item[] {
  return items.filter((entry) => existsIn(entry, version));
}

export function getBlocks(version: string): Block[] {
  return blocks.filter((entry) => existsIn(entry, version));
}

export function getRecipes(version: string): Recipe[] {
  return recipes.filter((entry) => existsIn(entry, version));
}

export function getOres(version: string): Ore[] {
  return ores.filter((entry) => existsIn(entry, version));
}

// The value of a list of versioned values (a text, some stats) for the given version.
function pick<T extends { since: string; until?: string }>(list: T[], version: string): T | undefined {
  return list.find((entry) => existsIn(entry, version));
}

// The same object without its `since` and `until`: what the pages show does not need the range.
function sansPeriode<T extends { since: string; until?: string }>(periode: T): Omit<T, "since" | "until"> {
  const { since, until, ...reste } = periode;
  void since;
  void until;
  return reste;
}

// An alloy as it is in the given version: its texts, stats and traits are the ones of that version.
function resolveAlloy(data: AlloyData, version: string): Alloy {
  const { role, mod, traits, tools, armor, ...rest } = data;
  const periodeArmure = pick(armor, version);
  return {
    ...rest,
    role: pick<Versionne<string>>(role, version)?.value ?? "",
    mod: pick<Versionne<string>>(mod, version)?.value ?? "",
    traits: traits.filter((trait) => existsIn(trait, version)).map(sansPeriode),
    tools: sansPeriode(pick(tools, version) ?? tools[0]),
    armor: periodeArmure && sansPeriode(periodeArmure),
  };
}

export function getAlloys(version: string): Alloy[] {
  return alloys.filter((entry) => existsIn(entry, version)).map((entry) => resolveAlloy(entry, version));
}

// The alloys that have gear in the version, even before the foundry: the tools of v0.1.0 come from the creative tab.
export function getGear(version: string): Alloy[] {
  return alloys.filter((entry) => pick(entry.tools, version)).map((entry) => resolveAlloy(entry, version));
}

// The sentence of a row of the Objets page for the version ("" if the alloy has none then).
export function getPhrase(alloy: string, famille: "tools" | "weapons" | "armor", version: string): string {
  return pick(phrases[alloy]?.[famille] ?? [], version)?.value ?? "";
}

export function getReferences(): Reference[] {
  return references;
}

// The groups of "Materials and blocks", with only the items that exist in the version; a group without any is dropped.
export function getMateriaux(version: string): GroupeMateriaux[] {
  const presents = new Set([...getItems(version), ...getBlocks(version)].map((entry) => entry.id));
  return materiaux
    .map((groupe) => ({ ...groupe, items: groupe.items.filter((id) => presents.has(id)) }))
    .filter((groupe) => groupe.items.length > 0);
}

// The fuels of the burn time table, with the durations of the given version.
export function getFuels(version: string): Fuel[] {
  return fuels.filter((entry) => existsIn(entry, version)).flatMap(({ durations, ...fuel }) => {
    const duree = durations.find((d) => existsIn(d, version));
    return duree ? [{ ...fuel, foundry: duree.foundry, high: duree.high }] : [];
  });
}

// The texts of the Fonderie page: the "how to use it" ones that exist in the version, and the heat levels.
export function getFonderie(version: string): Fonderie {
  return { howto: fonderie.howto.filter((texte) => compareVersions(texte.since, version) <= 0), levels: fonderie.levels };
}

// Minecraft items have no version: they are always available.
export function getVanillaItems(): VanillaItem[] {
  return vanilla;
}

// --- Texts of the "Démarrer" pages ------------------------------------------------------

const faq: Faq = faqJson;
const credits: Credits = creditsJson;
const mentions: PageLegale = mentionsJson;
const politique: Politique = confidentialiteJson;
const demarrer: Demarrer = demarrerJson;

export function getFaq(): Faq {
  return faq;
}

export function getCredits(): Credits {
  return credits;
}

export function getMentions(): PageLegale {
  return mentions;
}

// The privacy policy page, built from its most recent dated version: to update the policy, add a version at the
// end of the list in data/confidentialite.json; the page and its "last update" date follow. When two versions
// have the same date, the last one of the list wins.
export function getConfidentialite(): PageLegale {
  const recente = politique.versions.reduce((a, b) => (b.date >= a.date ? b : a));
  const date = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${recente.date}T00:00:00Z`));
  return {
    titre: politique.titre,
    intro: [{ texte: `${politique.intro} Dernière mise à jour : ${date}.` }],
    sections: recente.sections,
  };
}

export function getDemarrer(): Demarrer {
  return demarrer;
}

// --- Lookup by id ---------------------------------------------------------------------

// Name and image of an item, a block or a Minecraft item, whatever its version.
export function getObjet(id: string): { name: string; image: string } | undefined {
  return [...items, ...blocks, ...vanilla].find((entry) => entry.id === id);
}
