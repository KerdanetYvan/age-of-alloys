import CarteFonderie from "./CarteFonderie";
import EnTetePageContenu from "./EnTetePageContenu";
import NiveauChaleur from "./NiveauChaleur";
import PageWiki from "./PageWiki";
import SuiteContenu from "./SuiteContenu";
import TableauCombustion from "./TableauCombustion";
import TitreDeSection from "./TitreDeSection";
import { getBlocks, getFonderie, getFuels, getObjet } from "@/lib/donnees";

// 100 ticks -> "5 s", 4800 ticks -> "4 min": 20 ticks make a second.
function duree(ticks: number): string {
  const secondes = Math.round(ticks / 20);
  if (secondes < 120) return `${secondes} s`;
  const reste = secondes % 60;
  return reste === 0 ? `${secondes / 60} min` : `${Math.floor(secondes / 60)} min ${reste} s`;
}

// A batch takes 200 ticks (10 s): "½ fonte", "2 fontes".
function fontes(ticks: number): string {
  const n = Math.floor(ticks / 200);
  return n < 1 ? "½ fonte" : `${n} fonte${n > 1 ? "s" : ""}`;
}

const tempsEtFontes = (ticks: number) => `${duree(ticks)} · ${fontes(ticks)}`;

export default function PageFonderie({ version }: { version: string }) {
  const blocs = getBlocks(version);
  const fonderie = blocs.some((b) => b.id === "alloy_foundry");
  // The high foundry arrived in v0.5.0. Before it, the only foundry reached heat 3.
  const haute = blocs.some((b) => b.id === "high_alloy_foundry");
  const { howto, levels } = getFonderie(version);
  const image = (id: string) => getObjet(id)?.image ?? "";

  return (
    <PageWiki courant="contenu" version={version} espace="large">
      <EnTetePageContenu
        titre="Fonderie"
        texte="La fonderie est le bloc qui fond plusieurs lingots en un alliage. On y met les ingrédients et un combustible : plus l'alliage est avancé, plus le combustible doit être chaud."
        image="/images/contenu/entete-fonderie.png"
      />

      {!fonderie ? (
        <p className="rounded-xl bg-encart-info-fond px-5.5 py-4">
          La v{version} n&apos;a pas encore de fonderie : elle arrive avec la v0.2.0.
        </p>
      ) : (
        <>
          <section className="flex flex-col gap-7">
            <TitreDeSection titre={haute ? "Deux fonderies" : "La fonderie"} />
            <p className="text-texte-attenue">
              {haute ? "Deux blocs, qui s'utilisent pareil mais n'atteignent pas la même chaleur." : "Un bloc, pour tous les alliages."}
            </p>
            <div className="flex flex-col gap-10 max-md:gap-7 md:flex-row md:gap-14">
              <CarteFonderie
                nom="Fonderie d'alliages"
                icone="/images/contenu/tuile-fonderie.png"
                reperes={
                  haute
                    ? [
                        { nom: "CHALEUR MAXIMALE", valeur: "2", detail: "Bronze et duralumin" },
                        { nom: "FLAMME ALLUMÉE", valeur: "Orange", detail: "Chaleur 1 et 2" },
                      ]
                    : [{ nom: "CHALEUR MAXIMALE", valeur: "3", detail: "Tous les alliages" }]
                }
              />
              {haute && (
                <>
                  <div className="hidden w-0.5 self-stretch bg-trait max-md:block max-md:h-px max-md:w-full max-md:self-auto md:block" aria-hidden="true" />
                  <CarteFonderie
                    nom="Haute fonderie d'alliages"
                    icone="/images/contenu/haute-fonderie.png"
                    reperes={[
                      { nom: "CHALEUR MAXIMALE", valeur: "3", detail: "Aussi l'acier" },
                      { nom: "FLAMME ALLUMÉE", valeur: "Bleue", detail: "Chaleur 3" },
                    ]}
                  />
                </>
              )}
            </div>
          </section>

          <section className="flex flex-col gap-7">
            <TitreDeSection titre="Comment s'en servir" />
            <div className="grid gap-7 md:grid-cols-2 md:gap-x-14">
              {howto.map((texte) => (
                <div key={texte.id} className="flex flex-col gap-2">
                  <h3 className="font-rustre text-[22px] font-bold leading-7">{texte.title}</h3>
                  <p className="leading-[26px] text-texte-attenue">{texte.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <TitreDeSection titre="La chaleur" />
            <p className="text-texte-attenue">
              Chaque recette demande un niveau de chaleur, que l&apos;on lit sur la flamme de la fonderie. Un combustible plus chaud convient aussi aux recettes plus froides, et un combustible trop froid pour la recette n&apos;est pas consommé.
            </p>
            <div>
              {levels.map((niveau) => (
                <NiveauChaleur
                  key={niveau.level}
                  niveau={niveau.level as 1 | 2 | 3}
                  condition={niveau.condition}
                  exemples={niveau.examples.map(image)}
                  texte={niveau.text}
                />
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <TitreDeSection titre="Combien de temps ça brûle" />
            <p className="text-texte-attenue">
              Une fonte dure 10 secondes. Voici combien de temps tient chaque combustible {haute ? "selon la fonderie" : "dans la fonderie"}.
            </p>
            <TableauCombustion
              colonnes={haute ? ["Fonderie", "Haute fonderie"] : ["Fonderie"]}
              lignes={getFuels(version).map((fuel) => ({
                id: fuel.id,
                nom: fuel.name,
                icones: fuel.icons.map(image),
                valeurs: haute
                  ? [tempsEtFontes(fuel.foundry), tempsEtFontes(fuel.high ?? fuel.foundry)]
                  : [tempsEtFontes(fuel.foundry)],
              }))}
            />
          </section>
        </>
      )}

      <SuiteContenu
        tuiles={[
          { titre: "Minerais", description: "Où creuser, à quelle profondeur, et quoi en faire.", icone: image("tin_ore"), href: "/contenu/minerais" },
          { titre: "Alliages", description: "Bronze, duralumin, acier : ce qu'ils sont et ce qu'ils font.", icone: "/images/contenu/tuile-alliages.png", href: "/contenu/alliages" },
        ]}
      />
    </PageWiki>
  );
}
