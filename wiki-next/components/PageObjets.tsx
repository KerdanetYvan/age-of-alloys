import EnTetePageContenu from "./EnTetePageContenu";
import FiltreAlliage from "./FiltreAlliage";
import GroupeMateriaux from "./GroupeMateriaux";
import LigneObjet from "./LigneObjet";
import PageWiki from "./PageWiki";
import SuiteContenu from "./SuiteContenu";
import TableauPieces from "./TableauPieces";
import TitreDeSection from "./TitreDeSection";
import { getGear, getMateriaux, getObjet, getPhrase, getReferences } from "@/lib/donnees";
import type { StatsArmure } from "@/lib/types";

// "1 000": a space between the thousands.
const milliers = (n: number) => n.toLocaleString("fr-FR");

const pieces = [
  { cle: "helmet", nom: "Casque" },
  { cle: "chestplate", nom: "Plastron" },
  { cle: "leggings", nom: "Jambières" },
  { cle: "boots", nom: "Bottes" },
] as const;

const statsArmure = (a: StatsArmure) => [
  { nom: "Protection", valeur: String(a.total.protection) },
  { nom: "Durabilité", valeur: milliers(a.total.durability) },
  { nom: "Robustesse", valeur: String(a.toughness) },
  { nom: "Enchantement", valeur: String(a.enchant) },
];

const icone = (id: string) => `/images/items/${id}.png`;

export default function PageObjets({ version }: { version: string }) {
  const alliages = getGear(version);
  const references = getReferences();
  const avecArmure = alliages.filter((a) => a.armor);
  const refsArmure = references.filter((r) => r.armor);
  const materiaux = getMateriaux(version);

  return (
    <PageWiki courant="contenu" version={version} espace="large">
      <EnTetePageContenu
        titre="Objets et armures"
        texte="Les alliages ne servent pas qu'à remplir un coffre : ils deviennent l'équipement qui te permet de creuser plus loin, de te battre et de survivre plus longtemps. Chacun a son caractère, à toi de choisir celui qui te convient."
        image="/images/contenu/entete-objets.png"
      />

      <FiltreAlliage alliages={alliages.map((a) => ({ id: a.id, nom: a.name }))}>
        <section className="flex flex-col gap-5">
          <TitreDeSection titre="Outils" />
          <p className="text-texte-attenue">Pioche, hache, pelle et houe d&apos;un même alliage ont les mêmes chiffres. Tous minent au niveau du fer.</p>
          <div>
            {alliages.map((a) => (
              <LigneObjet
                key={a.id}
                alliage={a.id}
                badge={a.name}
                icone={icone(`${a.id}_pickaxe`)}
                nom={`Outils en ${a.name.toLowerCase()}`}
                texte={getPhrase(a.id, "tools", version)}
                stats={[
                  { nom: "Durabilité", valeur: milliers(a.tools.durability) },
                  { nom: "Minage", valeur: a.tools.speed },
                  { nom: "Enchantement", valeur: String(a.tools.enchant) },
                ]}
              />
            ))}
            {references.filter((r) => r.tools).map((r) => (
              <LigneObjet
                key={r.id}
                alliage={null}
                badge="Référence"
                icone={icone(r.icons.tools ?? "")}
                nom={`Outils en ${r.name}`}
                texte="Repère Minecraft."
                stats={[
                  { nom: "Durabilité", valeur: milliers(r.tools!.durability) },
                  { nom: "Minage", valeur: r.tools!.speed },
                  { nom: "Enchantement", valeur: String(r.tools!.enchant) },
                ]}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <TitreDeSection titre="Armes" />
          <p className="text-texte-attenue">Les chiffres de l&apos;épée ; la hache profite du même effet.</p>
          <div>
            {alliages.map((a) => (
              <LigneObjet
                key={a.id}
                alliage={a.id}
                badge={a.name}
                icone={icone(`${a.id}_sword`)}
                nom={`Épée en ${a.name.toLowerCase()}`}
                texte={getPhrase(a.id, "weapons", version)}
                stats={[
                  { nom: "Dégâts", valeur: a.tools.damage },
                  { nom: "Attaque", valeur: a.tools.attack },
                  { nom: "Durabilité", valeur: milliers(a.tools.durability) },
                ]}
              />
            ))}
            {references.filter((r) => r.tools).map((r) => (
              <LigneObjet
                key={r.id}
                alliage={null}
                badge="Référence"
                icone={icone(r.icons.weapons ?? "")}
                nom={`Épée en ${r.name}`}
                texte="Repère Minecraft."
                stats={[
                  { nom: "Dégâts", valeur: r.tools!.damage },
                  { nom: "Attaque", valeur: r.tools!.attack },
                  { nom: "Durabilité", valeur: milliers(r.tools!.durability) },
                ]}
              />
            ))}
          </div>
        </section>

        {avecArmure.length > 0 && (
          <section className="flex flex-col gap-5">
            <TitreDeSection titre="Armures" />
            <p className="text-texte-attenue">Les chiffres du jeu complet (4 pièces). Le détail pièce par pièce est dans le tableau juste après.</p>
            <div>
              {avecArmure.map((a) => (
                <LigneObjet
                  key={a.id}
                  alliage={a.id}
                  badge={a.name}
                  icone={icone(`${a.id}_chestplate`)}
                  nom={`Armure en ${a.name.toLowerCase()}`}
                  texte={getPhrase(a.id, "armor", version)}
                  stats={statsArmure(a.armor!)}
                />
              ))}
              {refsArmure.map((r) => (
                <LigneObjet
                  key={r.id}
                  alliage={null}
                  badge="Référence"
                  icone={icone(r.icons.armor ?? "")}
                  nom={`Armure en ${r.name}`}
                  texte="Repère Minecraft."
                  stats={statsArmure(r.armor!)}
                />
              ))}
            </div>
            <h3 className="pt-4 font-rustre text-[22px] font-bold leading-7">Pièce par pièce (protection · durabilité)</h3>
            <TableauPieces
              pieces={pieces.map((p) => p.nom)}
              colonnes={[
                ...avecArmure.map((a) => ({ id: a.id, nom: a.name, armure: a.armor! })),
                ...refsArmure.map((r) => ({ id: null, nom: r.id === "iron" ? "Fer" : "Diamant", armure: r.armor! })),
              ].map(({ id, nom, armure }) => ({
                id,
                nom,
                valeurs: pieces.map((p) => `${armure.pieces[p.cle].protection} · ${armure.pieces[p.cle].durability}`),
              }))}
            />
          </section>
        )}
      </FiltreAlliage>

      <section className="flex flex-col gap-6">
        <TitreDeSection titre="Matériaux et blocs" />
        <div>
          {materiaux.map((groupe) => (
            <GroupeMateriaux
              key={groupe.id}
              titre={groupe.title}
              texte={groupe.text}
              icones={groupe.items.map((id) => ({ id, nom: getObjet(id)?.name ?? id, image: getObjet(id)?.image ?? "" }))}
            />
          ))}
        </div>
      </section>

      <SuiteContenu
        tuiles={[
          { titre: "Recettes", description: "Établi, four, forge : toutes les recettes du mod.", icone: "/images/contenu/tuile-recettes.png", href: "/recettes" },
        ]}
      />
    </PageWiki>
  );
}
