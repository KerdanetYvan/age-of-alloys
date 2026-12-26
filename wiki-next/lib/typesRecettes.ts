import type { Recipe } from "./types";

// The name shown for each kind of recipe, in the order of the filter.
export const typesRecettes: { id: Recipe["kind"]; nom: string }[] = [
  { id: "crafting", nom: "Établi" },
  { id: "smelting", nom: "Four" },
  { id: "blasting", nom: "Haut fourneau" },
  { id: "foundry", nom: "Fonderie" },
  { id: "smithing", nom: "Forge" },
];
