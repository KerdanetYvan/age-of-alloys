import PageWiki from "./PageWiki";
import TitrePage from "./TitrePage";
import VersionHistorique from "./VersionHistorique";
import { getChangelog, getVersionList } from "@/lib/donnees";

// The history shows every version, whatever the version chosen in the header: that one only keeps the menu in place.
export default function PageHistorique({ version }: { version: string }) {
  const badges = new Map(getVersionList().map((v) => [v.version, v.badges.filter((badge) => badge !== "stable")]));

  return (
    <PageWiki courant="ressources" version={version} espace="large">
      <div className="flex flex-col gap-14">
        <TitrePage
          titre="Historique des versions"
          texte="Ce qui a changé dans le mod, version après version, de la plus récente à la plus ancienne. Cette page ne dépend pas de la version choisie dans l'en-tête."
        />
        <div className="flex flex-col">
          {getChangelog().map((entree) => (
            <VersionHistorique key={entree.version} entree={entree} badges={badges.get(entree.version) ?? []} />
          ))}
        </div>
        <a
          href="https://github.com/KerdanetYvan/age-of-alloys/blob/main/CHANGELOG.md"
          target="_blank"
          rel="noreferrer"
          className="self-start text-[17px] font-semibold leading-[27px] text-cuivre hover:underline"
        >
          Le détail technique complet est dans le CHANGELOG du dépôt GitHub →
        </a>
      </div>
    </PageWiki>
  );
}
