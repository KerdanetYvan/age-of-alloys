import type { Metadata } from "next";
import EncartBeta from "@/components/EncartBeta";
import OngletsInstallation from "@/components/OngletsInstallation";
import PageWiki from "@/components/PageWiki";
import QuestionFaq from "@/components/QuestionFaq";
import Specification from "@/components/Specification";
import SuitePage from "@/components/SuitePage";
import TitreDeSection from "@/components/TitreDeSection";
import TitrePage from "@/components/TitrePage";
import { getDemarrer, getLatestPublished } from "@/lib/donnees";

export const metadata: Metadata = { title: "Installation · Age of Alloys" };

export default function Page() {
  const version = getLatestPublished().version;
  const { prerequis, methodes, faq } = getDemarrer();

  return (
    <PageWiki courant="demarrer" version={version}>
      <TitrePage
        titre="Installation"
        texte="Deux façons d'installer Age of Alloys : avec l'application CurseForge, la plus simple, ou à la main avec Forge. Dans les deux cas, compte quelques minutes."
      />

      <section className="flex flex-col gap-11">
        <TitreDeSection titre={`Ce qu'il te faut pour la v${version}`} />
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-11">
          {prerequis.map((spec, index) => (
            <div key={spec.nom} className="flex items-center gap-6 sm:gap-11">
              {index > 0 && <div className="hidden h-16 w-0.5 bg-trait sm:block" aria-hidden="true" />}
              <Specification {...spec} />
            </div>
          ))}
        </div>
        <EncartBeta>
          Tout le parcours fonctionne en survie, mais quelques défauts sont encore possibles. Pense à sauvegarder tes mondes importants.
        </EncartBeta>
      </section>

      <section className="flex flex-col gap-7">
        <TitreDeSection titre="Comment installer le mod" />
        <OngletsInstallation methodes={methodes} version={version} />
      </section>

      <section className="flex flex-col gap-7">
        <TitreDeSection titre="Un souci ?" />
        <div className="border-t-2 border-trait">
          {faq.map((q, index) => (
            <QuestionFaq key={q.question} {...q} ouverte={index === 0} />
          ))}
        </div>
      </section>

      <SuitePage
        titre="Et ensuite ?"
        tuile={{
          titre: "Comment jouer",
          description: "Du premier lingot à l'armure d'acier, étape par étape.",
          icone: "/images/accueil/icone-comment-jouer.svg",
          href: "/demarrer/comment-jouer",
        }}
      />
    </PageWiki>
  );
}
