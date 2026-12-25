import changelogJson from "@/data/changelog.json";
import type { BadgeVersion, ChangelogVersion, VersionRef } from "./types";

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
