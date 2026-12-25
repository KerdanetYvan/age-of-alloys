import type { Metadata } from "next";
import Image from "next/image";
import EnTetePageContenu from "@/components/EnTetePageContenu";
import FicheMinerai from "@/components/FicheMinerai";
import PageWiki from "@/components/PageWiki";
import ProfondeurMinerais from "@/components/ProfondeurMinerais";
import SuiteContenu from "@/components/SuiteContenu";
import TitreDeSection from "@/components/TitreDeSection";
import { getAlloys, getLatestPublished, getObjet, getOres } from "@/lib/donnees";

export const metadata: Metadata = { title: "Minerais · Age of Alloys" };

const majuscule = (texte: string) => texte.charAt(0).toUpperCase() + texte.slice(1);
const hauteur = (y: number) => (y < 0 ? `−${-y}` : `${y}`);

export default function Page() {
  const version = getLatestPublished().version;
  const minerais = getOres(version);
  const alliages = getAlloys(version);
  const image = (id: string) => getObjet(id)?.image ?? "";

  return (
    <PageWiki courant="contenu" version={version}>
      <EnTetePageContenu
        titre="Minerais"
        texte="Quatre métaux se cachent sous terre : l'étain, l'aluminium, le magnésium et le manganèse. Chacun existe en minerai de pierre et en minerai d'ardoise des abîmes, dans tous les biomes du monde normal. Ils servent à faire les alliages."
        encart="Les minerais ne se génèrent que dans les chunks créés avec le mod. Crée un nouveau monde, ou explore une zone encore vierge."
        image="/images/contenu/entete-minerais.png"
      />

      {minerais.length === 0 ? (
        <p className="rounded-xl bg-encart-info-fond px-5.5 py-4">
          La v{version} n&apos;a pas encore de minerais : ils arrivent avec la v0.3.0.
        </p>
      ) : (
        <>
          <section className="flex flex-col gap-7">
            <TitreDeSection titre="Où creuser" />
            <p className="text-texte-attenue">
              La hauteur (Y) donne la zone : au milieu, les filons sont plus nombreux, vers les bords ils se raréfient.
            </p>
            <ProfondeurMinerais
              minerais={minerais.map((m) => ({ id: m.id, nom: m.name, icone: image(m.blocks[0]), yMin: m.yMin, yMax: m.yMax }))}
            />
            <div>
              {minerais.map((m) => {
                const alliage = alliages.find((a) => a.id === m.alloy);
                return (
                  <FicheMinerai
                    key={m.id}
                    nom={m.name}
                    textures={[...m.blocks, m.raw, m.ingot].map(image)}
                    phrase={m.note}
                    alliage={{ nom: alliage?.name ?? majuscule(m.alloy), image: image(alliage?.ingot ?? "") }}
                    chiffres={[
                      { libelle: "Hauteur (Y)", valeur: `${hauteur(m.yMin)} à ${hauteur(m.yMax)}` },
                      { libelle: "Filons par chunk", valeur: String(m.veins) },
                      { libelle: "Taille d'un filon", valeur: String(m.size) },
                      { libelle: "Pioche minimale", valeur: majuscule(m.pickaxe) },
                    ]}
                  />
                );
              })}
            </div>
            <p className="text-[14px] leading-[22px] text-texte-attenue">
              « Pioche de niveau fer » veut dire fer, bronze, duralumin ou acier : tous minent au niveau du fer.
            </p>
          </section>

          <section className="flex flex-col gap-7">
            <TitreDeSection titre="Du minerai au lingot" />
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex flex-col gap-2">
                <h3 className="font-rustre text-[22px] font-bold leading-7">Ce que lâche un minerai</h3>
                <p className="text-[14px] leading-[22px] text-texte-attenue">
                  Chaque minerai lâche son objet brut (étain brut, aluminium brut…), avec plus d&apos;objets en Fortune. Avec Silk Touch, on récupère le bloc lui-même.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-rustre text-[22px] font-bold leading-7">Fondre en lingot</h3>
                <p className="text-[14px] leading-[22px] text-texte-attenue">
                  L&apos;objet brut et les deux blocs de minerai se fondent en lingot : 10 s au four, 5 s au haut fourneau. Les lingots servent ensuite à fabriquer les alliages dans la fonderie.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-rustre text-[22px] font-bold leading-7">Les blocs</h3>
                <p className="text-[14px] leading-[22px] text-texte-attenue">
                  Neuf objets bruts font un bloc brut, et neuf lingots un bloc de lingots, pour chacun des quatre métaux. Un bloc se mine à la pioche : en pierre, ou en fer pour le magnésium et le manganèse.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {minerais.flatMap((m) => [`raw_${m.id}_block`, `${m.id}_block`]).map((id) => (
                    <Image key={id} src={image(id)} alt="" width={32} height={32} unoptimized className="[image-rendering:pixelated]" />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <SuiteContenu
        tuiles={[
          { titre: "Alliages", description: "Bronze, duralumin, acier : ce qu'ils sont et ce qu'ils font.", icone: "/images/contenu/tuile-alliages.png", href: "/contenu/alliages" },
          { titre: "Fonderie", description: "Deux blocs, trois niveaux de chaleur, et de quoi les alimenter.", icone: "/images/contenu/tuile-fonderie.png", href: "/contenu/fonderie" },
        ]}
      />
    </PageWiki>
  );
}
