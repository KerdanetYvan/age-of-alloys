import PageWiki from "./PageWiki";
import TitreDeSection from "./TitreDeSection";
import TitrePage from "./TitrePage";
import type { PageLegale as DonneesPageLegale, SegmentLegal } from "@/lib/types";

// A text made of pieces: links and the ones still to fill in are shown in copper, like in the mockup.
function Texte({ segments }: { segments: SegmentLegal[] }) {
  return segments.map((segment, index) =>
    segment.href ? (
      <a key={index} href={segment.href} className="text-cuivre underline">{segment.texte}</a>
    ) : segment.aTrouver ? (
      <span key={index} className="text-cuivre">{segment.texte}</span>
    ) : (
      segment.texte
    ),
  );
}

export default function PageLegale({ page, version }: { page: DonneesPageLegale, version: string }) {
  return (
    <PageWiki courant="ressources" version={version}>
      <div className="flex flex-col gap-12">
        <TitrePage titre={page.titre} texte={<Texte segments={page.intro} />} />

        {page.sections.map((section) => (
          <section key={section.titre} className="flex flex-col gap-5">
            <TitreDeSection titre={section.titre} />
            {section.texte && (
              <p className="text-texte-attenue">
                <Texte segments={section.texte} />
              </p>
            )}
            {section.lignes && (
              <ul className="flex flex-col gap-2">
                {section.lignes.map((ligne, index) => (
                  <li key={index} className="flex items-start gap-3.5">
                    <span className="mt-2.5 size-1.5 shrink-0 bg-cuivre" aria-hidden="true" />
                    <span><Texte segments={ligne} /></span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </PageWiki>
  );
}
