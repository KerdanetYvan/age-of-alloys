// Builds data/glossaire.json from the data of the wiki and the English names of the mod (en_us.json).
// Run it from wiki-next/ when an item or a block is added or renamed: node scripts/generer-glossaire.mjs
// The result is committed, because the site is built without the folder of the mod.
import { readFileSync, writeFileSync } from "node:fs";

const lire = (chemin) => JSON.parse(readFileSync(new URL(chemin, import.meta.url), "utf-8"));

const enUs = lire("../../src/main/resources/assets/ageofalloys/lang/en_us.json");
const sortie = new URL("../data/glossaire.json", import.meta.url);
const existant = JSON.parse(readFileSync(sortie, "utf-8"));

const noms = new Map();
for (const [fichier, prefixe] of [["items", "item"], ["blocks", "block"]]) {
  for (const { id, name, secret } of lire(`../data/${fichier}.json`)) {
    if (secret) continue; // a secret never leaves the site, so it is not sent to the translation service
    const en = enUs[`${prefixe}.ageofalloys.${id}`];
    if (!en) throw new Error(`Nom anglais introuvable pour ${prefixe} ${id}`);
    if (noms.has(name) && noms.get(name) !== en) throw new Error(`Deux noms anglais pour "${name}"`);
    noms.set(name, en);
  }
}

const resultat = {
  conserver: existant.conserver,
  // Longest names first, so that "Minerai d'aluminium des abîmes" wins over "Minerai d'aluminium".
  noms: [...noms].map(([fr, en]) => ({ fr, en })).sort((a, b) => b.fr.length - a.fr.length || a.fr.localeCompare(b.fr)),
};
writeFileSync(sortie, JSON.stringify(resultat, null, 2) + "\n");
console.log(`${resultat.noms.length} noms, ${resultat.conserver.length} termes à conserver`);
