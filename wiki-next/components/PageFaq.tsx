import CartePlateforme from "./CartePlateforme";
import ListeFaq from "./ListeFaq";
import PageWiki from "./PageWiki";
import TitrePage from "./TitrePage";
import { getFaq } from "@/lib/donnees";

export default function PageFaq({ version }: { version: string }) {
  const { intro, sections } = getFaq();

  return (
    <PageWiki courant="ressources" version={version}>
      <div className="flex flex-col gap-12">
        <TitrePage titre="FAQ et assistance" texte={intro} />
        <ListeFaq sections={sections} />
        <section className="flex flex-col items-center gap-3.5 text-center">
          <h2 className="text-[17px] font-semibold leading-[27px]">Tu n&apos;as pas trouvé ta réponse ?</h2>
          <p className="text-texte-attenue">Ouvre un ticket sur le dépôt GitHub, on te répondra là-bas.</p>
          <div className="flex w-full max-w-88.75 pt-1 text-left">
            <CartePlateforme plateforme="ticket" href="https://github.com/KerdanetYvan/age-of-alloys/issues" />
          </div>
        </section>
      </div>
    </PageWiki>
  );
}
