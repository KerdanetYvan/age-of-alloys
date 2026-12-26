// Checks that no secret of the mod (entries with "secret": true in data/) leaks into what the site serves.
// Run it from wiki-next/ after a build, with: npm run fuite. It exits with 1 when a secret is found.
//
// It looks in the pages that were built (.next/server/app), in the scripts sent to the browser (.next/static)
// and in public/. It does not look in the server code (.next/server/chunks): the data files are bundled there,
// with the secrets in them, but that code never leaves the server.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const wiki = fileURLToPath(new URL("..", import.meta.url));
const lireJson = (fichier) => JSON.parse(readFileSync(join(wiki, "data", fichier), "utf-8"));

const termes = new Set();
for (const fichier of ["items.json", "blocks.json", "recipes.json", "ores.json", "alloys.json"]) {
  for (const entree of lireJson(fichier)) {
    if (!entree.secret) continue;
    termes.add(entree.id);
    if (entree.name) termes.add(entree.name);
  }
}
if (termes.size === 0) {
  console.log("Aucune entrée secrète déclarée : rien à chercher.");
  process.exit(0);
}

const dossiers = [".next/server/app", ".next/static", "public"].map((d) => join(wiki, d));
if (!existsSync(dossiers[0])) {
  console.error("Le build est introuvable : lance d'abord npm run build.");
  process.exit(2);
}

function* parcourir(dossier) {
  if (!existsSync(dossier)) return;
  for (const entree of readdirSync(dossier, { withFileTypes: true })) {
    const chemin = join(dossier, entree.name);
    if (entree.isDirectory()) yield* parcourir(chemin);
    else yield chemin;
  }
}

let fuites = 0;
for (const dossier of dossiers) {
  for (const fichier of parcourir(dossier)) {
    const nom = relative(wiki, fichier).replaceAll("\\", "/");
    // The name of the file counts too: an image called after a secret would be reachable.
    const contenu = statSync(fichier).size < 20_000_000 ? readFileSync(fichier).toString("latin1") + "\n" + readFileSync(fichier, "utf-8") : "";
    for (const terme of termes) {
      if (nom.toLowerCase().includes(terme.toLowerCase()) || contenu.toLowerCase().includes(terme.toLowerCase())) {
        console.log(`Fuite : « ${terme} » dans ${nom}`);
        fuites++;
      }
    }
  }
}

if (fuites === 0) console.log(`Aucune fuite : ${termes.size} termes secrets cherchés, aucun trouvé.`);
else process.exitCode = 1;
