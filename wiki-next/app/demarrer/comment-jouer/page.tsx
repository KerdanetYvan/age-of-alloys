import type { Metadata } from "next";
import BandeauEtape from "@/components/BandeauEtape";
import EmplacementsMystere from "@/components/EmplacementsMystere";
import EncartInfo from "@/components/EncartInfo";
import PageWiki from "@/components/PageWiki";
import SuitePage from "@/components/SuitePage";
import TitreDeSection from "@/components/TitreDeSection";
import TitrePage from "@/components/TitrePage";
import { getDemarrer, getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Comment jouer · Age of Alloys" };

export default function Page() {
  const { premiersPas } = getDemarrer();

  return (
    <PageWiki courant="demarrer" version={getLatestPublished().version} espace="large">
      <TitrePage
        titre="Comment jouer"
        texte="Ici, pas de manuel à suivre : Age of Alloys se découvre comme du Minecraft, en creusant, en essayant, en se trompant parfois. Voici seulement de quoi faire le premier pas."
      />

      <section className="flex flex-col gap-7">
        <TitreDeSection titre="Tes trois premiers pas" />
        <div className="flex flex-col gap-6">
          {premiersPas.map((pas, index) => (
            <BandeauEtape key={pas.titre} numero={index + 1} pas={pas} />
          ))}
        </div>
      </section>

      <EncartInfo>
        Les nouveaux minerais n&apos;apparaissent que dans les chunks créés avec le mod : pars sur un nouveau monde, ou explore une zone encore vierge.
      </EncartInfo>

      <section className="flex flex-col gap-7">
        <TitreDeSection titre="Et après ?" />
        <div className="flex items-center gap-8 max-lg:flex-col max-lg:items-start lg:gap-16">
          <p className="flex-1 text-texte-attenue">
            Il y a d&apos;autres métaux, d&apos;autres flammes, d&apos;autres surprises. On n&apos;en dira pas plus : le plaisir, c&apos;est de les trouver toi-même.
          </p>
          <EmplacementsMystere />
        </div>
      </section>

      <SuitePage
        titre="Prêt à allumer ta première fonderie ?"
        tuile={{
          titre: "Installer le mod",
          description: "CurseForge ou Forge : deux façons de s'y mettre, en quelques minutes.",
          icone: "/images/accueil/icone-installation.svg",
          href: "/demarrer/installation",
        }}
      />
    </PageWiki>
  );
}
