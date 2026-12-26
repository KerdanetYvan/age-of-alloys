import EnTetePageContenu from "./EnTetePageContenu";
import ChaineAlliage from "./ChaineAlliage";
import PageWiki from "./PageWiki";
import RecetteFonderie from "./RecetteFonderie";
import SectionAlliage from "./SectionAlliage";
import SuiteContenu from "./SuiteContenu";
import TableauComparaison from "./TableauComparaison";
import TitreDeSection from "./TitreDeSection";
import { getAlloys, getBlocks, getItems, getObjet, getRecipes } from "@/lib/donnees";

const nombres = ["zéro", "un", "deux", "trois", "quatre"];

// "Le bronze", "L'acier".
const avecArticle = (nom: string) => (/^[aeiouyéè]/i.test(nom) ? `L'${nom.toLowerCase()}` : `Le ${nom.toLowerCase()}`);
// "le bronze", "l'acier".
const avecArticleMinuscule = (nom: string) => avecArticle(nom).replace(/^L/, "l").replace(/^Le/, "le");

// "Lingot de cuivre" -> "3 lingots de cuivre": only the first word takes the plural.
function groupe(nom: string, nombre: number): string {
  const [premier, ...reste] = nom.toLowerCase().split(" ");
  return `${nombre} ${[nombre > 1 ? `${premier}s` : premier, ...reste].join(" ")}`;
}

// "1 000": a space between the thousands.
const milliers = (n: number) => n.toLocaleString("fr-FR");

export default function PageAlliages({ version }: { version: string }) {
  const alliages = getAlloys(version);
  const recettes = getRecipes(version).filter((r) => r.kind === "foundry");
  // The high foundry arrived in v0.5.0. Before it, the only foundry reached heat 3; after it, it stops at 2.
  const hauteFonderie = getBlocks(version).some((b) => b.id === "high_alloy_foundry");
  const charbonPurifie = getItems(version).some((i) => i.id === "purified_coal");
  const objet = (id: string) => getObjet(id);
  const image = (id: string) => objet(id)?.image ?? "";
  const nom = (id: string) => objet(id)?.name ?? id;

  return (
    <PageWiki courant="contenu" version={version} espace="large">
      <EnTetePageContenu
        titre="Alliages"
        texte={
          alliages.length === 0
            ? "Du métal à forger dans la fonderie : un bonus pour l'armure, un autre pour les outils et les armes."
            : `Le mod ajoute ${nombres[alliages.length]} alliages : ${alliages.map((a) => avecArticleMinuscule(a.name)).join(", ").replace(/, ([^,]*)$/, " et $1")}. Chacun a son rôle, sa recette dans la fonderie et son caractère : un bonus pour l'armure, un autre pour les outils et les armes.`
        }
        image="/images/contenu/entete-alliages.png"
        basse
        recadrage={{ width: "177.78%", height: "210.53%", left: "-55.56%", top: "-105.26%" }}
      />

      {alliages.length === 0 ? (
        <p className="rounded-xl bg-encart-info-fond px-5.5 py-4">
          La v{version} n&apos;a pas encore d&apos;alliages : ils arrivent avec la v0.2.0.
        </p>
      ) : (
        <>
          <section className="flex flex-col gap-7">
            <TitreDeSection titre="Du minerai à l'alliage" />
            <ChaineAlliage
              etapes={[
                { label: "MINERAI", image: image("tin_ore") },
                { label: "MATIÈRES", image: image("tin_ingot") },
                { label: "FONDERIE", image: image("alloy_foundry") },
                { label: "ALLIAGE", image: image("bronze_chestplate") },
              ]}
            />
            <p className="text-texte-attenue">
              On creuse les minerais et on les fond au four en lingots. Ces lingots
              {alliages.some((a) => a.id === "steel") ? ` (et, pour l'acier, du ${charbonPurifie ? "charbon purifié" : "charbon"})` : ""} sont les ingrédients
              de la fonderie : elle les mélange avec un combustible assez chaud pour donner l&apos;alliage.
            </p>
          </section>

          {alliages.map((alliage, index) => {
            const recette = recettes.find((r) => r.result === alliage.ingot);
            // Up to four items fit in the window: below that, each item has its own slot, otherwise a slot has a count.
            const parts = [...(recette?.ingredients ?? [])].sort((a, b) => b.count - a.count);
            const total = parts.reduce((somme, p) => somme + p.count, 0);
            const cases = total <= 4
              ? parts.flatMap((p) => Array.from({ length: p.count }, () => ({ image: image(p.item) })))
              : parts.map((p) => ({ image: image(p.item), nombre: p.count }));

            return (
              <SectionAlliage
                key={alliage.id}
                titre={avecArticle(alliage.name)}
                reperes={[
                  { nom: "CHALEUR", valeur: String(alliage.heat), detail: alliage.fuel },
                  { nom: "PAR FONTE", valeur: String(alliage.batch), detail: alliage.batch > 1 ? "lingots" : "lingot" },
                  hauteFonderie && alliage.heat === 3
                    ? { nom: "FONDU DANS", valeur: "Haute fonderie", detail: "La seule à atteindre la chaleur 3" }
                    : { nom: "FONDU DANS", valeur: "Fonderie", detail: `Chaleur maximale ${hauteFonderie ? 2 : 3}` },
                ]}
                real={alliage.real}
                mod={hauteFonderie ? alliage.mod : alliage.modOld ?? alliage.mod}
                recetteAGauche={index % 2 === 1}
                recette={recette && (
                  <RecetteFonderie
                    titre={nom(alliage.ingot)}
                    ingredients={cases}
                    combustible={{ image: image(alliage.fuelItem) }}
                    resultat={{ image: image(alliage.ingot), nombre: recette.count }}
                    legende={`${parts.map((p) => groupe(nom(p.item), p.count)).join(" + ")} donnent ${groupe(nom(alliage.ingot), recette.count)}.`}
                    chaleur={`Chaleur ${recette.heat} · ${(recette.time ?? 0) / 20} s`}
                  />
                )}
                traits={alliage.traits}
                iconeTrait={(trait) => image(trait.icon)}
              />
            );
          })}

          <section className="flex flex-col gap-7">
            <TitreDeSection titre="Les comparer" />
            <TableauComparaison
              colonnes={["Alliage", "Chaleur", "Lingots par fonte", "Durabilité outils", "Vitesse de minage", "Protection armure"]}
              lignes={alliages.map((a) => ({
                nom: a.name,
                valeurs: [String(a.heat), String(a.batch), milliers(a.tools.durability), a.tools.speed, String(a.armor.total.protection)],
              }))}
            />
          </section>
        </>
      )}

      <SuiteContenu
        tuiles={[
          { titre: "Minerais", description: "Où creuser, à quelle profondeur, et quoi en faire.", icone: image("tin_ore"), href: "/contenu/minerais" },
          { titre: "Fonderie", description: "Deux blocs, trois niveaux de chaleur, et de quoi les alimenter.", icone: "/images/contenu/tuile-fonderie.png", href: "/contenu/fonderie" },
        ]}
      />
    </PageWiki>
  );
}
