import BlocPresentation from "@/components/BlocPresentation";
import CartePlateforme from "@/components/CartePlateforme";
import GroupeNouveautes from "@/components/GroupeNouveautes";
import EnTete from "@/components/EnTete";
import Nouveautes from "@/components/Nouveautes";
import PiedDePage from "@/components/PiedDePage";
import TeaserDeveloppeurs from "@/components/TeaserDeveloppeurs";
import TitreDeSection from "@/components/TitreDeSection";
import Tuile from "@/components/Tuile";
import type { ChangelogVersion } from "@/lib/types";
import { getLatestPublished, getVersionList } from "@/lib/donnees";
import { FournisseurVersion } from "./LienVersion";

// Home page of one version of the mod: the content comes from that version's data.
export default function Accueil({ version }: { version: ChangelogVersion }) {
  // One group per category that has entries; the last ones get a separator.
  const groupes = [
    { titre: "Ajouté", glyphe: "/images/accueil/glyphe-ajoute.svg", puces: version.added ?? [] },
    { titre: "Modifié", glyphe: "/images/accueil/glyphe-modifie.svg", puces: version.changed ?? [] },
  ].filter((groupe) => groupe.puces.length > 0);

  return (
    <FournisseurVersion version={version.version} derniereVersion={getLatestPublished().version} connues={getVersionList().map((v) => v.version)}>
    <div className="bg-fond">
      <EnTete courant="accueil" versions={getVersionList()} />

      <main>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-20 pb-20 pt-14 max-md:gap-10 max-md:px-5 max-md:pb-14 max-md:pt-8">
        <div className="flex gap-7 max-md:flex-col max-md:gap-4">
          <CartePlateforme
            plateforme="curseforge"
            href="https://www.curseforge.com/minecraft/mc-mods/age-of-alloys"
          />
          <CartePlateforme
            plateforme="github"
            href="https://github.com/KerdanetYvan/age-of-alloys"
          />
        </div>

        <div className="flex flex-col gap-22 max-md:gap-12">
          <BlocPresentation
            titre="Le fer ne suffit plus."
            texte="Age of Alloys ajoute quatre métaux à découvrir sous terre, une fonderie pour les marier, et des alliages qui changent la façon dont tu explores, te bats et t'équipes. Chaque métal a son caractère. À toi de composer le tien."
            image="/images/accueil/bloc-1-metaux.png"
            largeur={640}
            hauteur={360}
            imageAGauche={false}
            fondu={true}
          />
          <BlocPresentation
            titre="Du nouveau sous la terre"
            texte="Étain, aluminium, magnésium, manganèse : quatre minerais à débusquer dans les profondeurs, avec leurs pépites brutes et leurs blocs. Chaque descente est une raison de plus de prendre ta pioche."
            image="/images/accueil/bloc-2-minerais.png"
            largeur={400}
            hauteur={520}
            imageAGauche={true}
            fondu={false}
          />
          <BlocPresentation
            titre="Enfin un vrai métier"
            texte="Deux fonderies pour marier les métaux : la fonderie à alliages pour les premiers mélanges, et la haute fonderie, bien plus chaude, pour les alliages les plus exigeants comme l'acier. Choisis ton combustible, maîtrise ta flamme, et découvre les recettes de chaque alliage."
            image="/images/accueil/bloc-3-fonderies.png"
            largeur={620}
            hauteur={350}
            imageAGauche={false}
            fondu={false}
          />
          <BlocPresentation
            titre="Forge ton équipement"
            texte="Chaque alliage donne naissance à ses propres armures et outils, avec leurs forces et leurs particularités : vitesse de minage, légèreté, résistance, bonus à l'équipement complet… Choisis ton matériau selon ce que tu comptes faire, et complète ton équipement pour en tirer le meilleur."
            image="/images/accueil/bloc-4-equipement.png"
            largeur={440}
            hauteur={440}
            imageAGauche={true}
            fondu={false}
          />
        </div>
      </div>

        <Nouveautes
          titre={`Quoi de neuf dans la v${version.version}`}
          accroche={version.summary ?? ""}
        >
          {groupes.map((groupe, index) => (
            <GroupeNouveautes
              key={groupe.titre}
              titre={groupe.titre}
              glyphe={groupe.glyphe}
              puces={groupe.puces}
              separe={index > 0}
            />
          ))}
        </Nouveautes>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-20 py-20 max-md:gap-10 max-md:px-5 max-md:py-12">
        <section className="flex flex-col gap-7">
          <TitreDeSection titre="Par où démarrer" />
          <div className="flex gap-6 max-md:flex-col max-md:gap-4">
            <Tuile
              titre="Installation"
              description="Guide d'installation du mod"
              icone="/images/accueil/icone-installation.svg"
              href="/demarrer/installation"
            />
            <Tuile
              titre="Comment jouer"
              description="Du premier minerai au premier alliage."
              icone="/images/accueil/icone-comment-jouer.svg"
              href="/demarrer/comment-jouer"
            />
            <Tuile
              titre="Recettes"
              description="Fonderie et établi, toutes au même endroit."
              icone="/images/accueil/icone-recettes.svg"
              href="/recettes"
            />
          </div>
        </section>

        <TeaserDeveloppeurs />
      </div>
      </main>

      <PiedDePage />
    </div>
    </FournisseurVersion>
  );
}
