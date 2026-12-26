import { getObjet, getRecipes } from "./donnees";
import { groupe, secondes } from "./texte";
import { typesRecettes } from "./typesRecettes";
import { compareVersions } from "./versions";
import type { CarteRecette, CaseRecette, FenetreRecette, GroupeRecette, Recipe } from "./types";

const nom = (id: string) => getObjet(id)?.name ?? id;
const image = (id: string) => getObjet(id)?.image ?? "";

// "3 × lingot de bronze, 2 × bâton": an item alone has no number.
const lister = (r: Recipe) => r.ingredients.map((i) => `${i.count > 1 ? `${i.count} × ` : ""}${nom(i.item).toLowerCase()}`).join(", ");

// The fuel drawn in the window of the foundry: the cheapest one that is hot enough.
const combustibles: Record<number, string> = { 1: "stick", 2: "coal", 3: "coal_block" };

function fenetre(r: Recipe): FenetreRecette {
  const resultat: CaseRecette = { image: image(r.result), nombre: r.count };
  const entrees = r.ingredients.map((i) => ({ image: image(i.item), nombre: i.count > 1 ? i.count : undefined }));
  switch (r.kind) {
    case "foundry": {
      // Up to four items fit in the window: below that, each item has its own slot, otherwise a slot has a count.
      const parts = [...r.ingredients].sort((a, b) => b.count - a.count);
      const total = parts.reduce((somme, p) => somme + p.count, 0);
      const cases = total <= 4
        ? parts.flatMap((p) => Array.from({ length: p.count }, () => ({ image: image(p.item) })))
        : parts.map((p) => ({ image: image(p.item), nombre: p.count }));
      return { genre: "foundry", ingredients: cases, combustible: { image: image(combustibles[r.heat ?? 1] ?? "stick") }, resultat, chaleur: `Chaleur ${r.heat} · ${secondes(r.time ?? 0)}` };
    }
    case "crafting": {
      // A shaped recipe has its grid; a shapeless one fills the grid from the top left.
      const plat = r.grid ?? r.ingredients.flatMap((i) => Array.from({ length: i.count }, () => i.item));
      return { genre: "crafting", grille: Array.from({ length: 9 }, (_, i) => (plat[i] ? image(plat[i]) : "")), resultat };
    }
    case "smithing":
      return { genre: "smithing", entrees, resultat };
    default:
      return { genre: "cuisson", entree: entrees[0], resultat };
  }
}

// Where to read more about the result of a recipe.
function lien(r: Recipe): CarteRecette["lien"] {
  if (r.result.endsWith("alloy_foundry")) return { texte: "La fonderie", href: "/contenu/fonderie" };
  if (r.kind === "foundry") return { texte: "Les alliages", href: "/contenu/alliages" };
  if (r.kind === "smelting" || r.kind === "blasting") return { texte: "Les minerais", href: "/contenu/minerais" };
  return { texte: "Objets et armures", href: "/contenu/objets" };
}

// Items the wiki does not show on its own (a secret of the mod): their recipes are left out.
const secrets = ["purified_coal"];

// Every recipe of the version as a card, with what its modal shows.
function getCartesRecettes(version: string): CarteRecette[] {
  return getRecipes(version).filter((r) => !secrets.includes(r.result)).map((r) => {
    const nomType = typesRecettes.find((t) => t.id === r.kind)?.nom ?? r.kind;
    const resume = r.kind === "foundry" ? `Chaleur ${r.heat} · ${secondes(r.time ?? 0)}`
      : r.kind === "smelting" || r.kind === "blasting" ? `Cuisson · ${secondes(r.time ?? 0)}`
      : lister(r);
    return {
      id: r.id,
      resultat: r.result,
      kind: r.kind,
      nomType,
      nom: nom(r.result),
      image: image(r.result),
      ingredients: r.ingredients.map((i) => ({ nom: nom(i.item), image: image(i.item) })),
      resume,
      legende: `${r.ingredients.map((i) => groupe(nom(i.item), i.count)).join(" + ")} ${r.ingredients.length === 1 && r.ingredients[0].count === 1 ? "donne" : "donnent"} ${groupe(nom(r.result), r.count)}.`,
      pied: r.kind === "foundry" ? `Chaleur ${r.heat} · ${secondes(r.time ?? 0)}` : nomType,
      fenetre: fenetre(r),
      details: [
        { nom: "Type", valeur: nomType },
        ...(r.heat !== undefined ? [{ nom: "Chaleur", valeur: String(r.heat) }] : []),
        ...(r.time !== undefined ? [{ nom: "Durée", valeur: secondes(r.time) }] : []),
        { nom: "Produit", valeur: groupe(nom(r.result), r.count) },
      ],
      // The recipe book of the foundry, which unlocks a recipe with one of its items, is there from v0.4.0.
      note: r.kind === "foundry" && compareVersions(version, "0.4.0") >= 0 ? "Se débloque dès qu'on possède l'un de ses ingrédients." : undefined,
      lien: lien(r),
    };
  });
}

// The recipes of the version grouped by the item they give: one card per item, whatever the number of ways to get it.
export function getGroupesRecettes(version: string): GroupeRecette[] {
  const groupes = new Map<string, CarteRecette[]>();
  for (const carte of getCartesRecettes(version)) groupes.set(carte.resultat, [...(groupes.get(carte.resultat) ?? []), carte]);

  return [...groupes.entries()].map(([id, variantes]) => {
    const distincts = <T,>(liste: T[], cle: (element: T) => string) => [...new Map(liste.map((e) => [cle(e), e])).values()];
    return {
      id,
      nom: variantes[0].nom,
      image: variantes[0].image,
      types: distincts(variantes.map((v) => ({ kind: v.kind, nomType: v.nomType })), (t) => t.kind),
      ingredients: distincts(variantes.flatMap((v) => v.ingredients), (i) => i.image),
      resume: variantes.length > 1 ? `${variantes.length} recettes` : variantes[0].resume,
      variantes,
    };
  });
}
