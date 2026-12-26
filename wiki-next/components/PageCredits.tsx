import CarteDroits from "./CarteDroits";
import LienTexte from "./LienTexte";
import PageWiki from "./PageWiki";
import TitreDeSection from "./TitreDeSection";
import TitrePage from "./TitrePage";
import { getCredits } from "@/lib/donnees";

export default function PageCredits({ version }: { version: string }) {
  const credits = getCredits();

  return (
    <PageWiki courant="ressources" version={version}>
      <div className="flex flex-col gap-12">
        <TitrePage titre="Crédits et licence" texte={credits.intro} />

        <section className="flex flex-col gap-5">
          <TitreDeSection titre="Le mod" />
          <p className="text-texte-attenue">
            {credits.mod.map((segment) =>
              segment.href ? (
                <a key={segment.texte} href={segment.href} target="_blank" rel="noopener noreferrer" className="text-cuivre underline">
                  {segment.texte}
                </a>
              ) : (
                segment.texte
              ),
            )}
          </p>
        </section>

        <section className="flex flex-col gap-5">
          <TitreDeSection titre="Licence" />
          <p className="text-texte-attenue">{credits.licence}</p>
          <CarteDroits type="permis" titre="Ce que tu peux faire" lignes={credits.permis} />
          <CarteDroits type="interdit" titre="Ce que tu ne peux pas faire" lignes={credits.interdit} />
          <LienTexte lien={credits.lienLicence} />
        </section>

        <section className="flex flex-col gap-5">
          <TitreDeSection titre="Minecraft et Mojang" />
          <p className="text-texte-attenue">{credits.mojang}</p>
        </section>
      </div>
    </PageWiki>
  );
}
