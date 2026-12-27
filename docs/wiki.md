# Le wiki : organisation et nouvelle version

Le wiki est dans `wiki-next/` (Next.js, déployé sur Vercel). Ses contenus sont des **données JSON** dans `wiki-next/data/`, lues par `lib/donnees.ts`. Il n'y a plus un jeu de pages par version : une seule page affiche, pour la version choisie, les entrées qui existent à ce moment-là.

## Les données

| Fichier | Contenu |
|---|---|
| `items.json`, `blocks.json`, `ores.json`, `alloys.json` | Les objets, blocs, minerais et alliages du mod. L'`id` est celui du mod. |
| `recipes.json` | Les recettes (établi, fonte, fonderie, forge). |
| `changelog.json` | Les versions, de la plus récente à la plus ancienne, avec leurs nouveautés (`added`, `changed`, `fixed`, `removed`). |
| `fonderie.json`, `fuels.json`, `materiaux.json`, `objets.json`, `vanilla.json`, `references.json` | Les valeurs et textes des pages de contenu. |
| `demarrer.json`, `faq.json`, `credits.json`, `mentions.json`, `confidentialite.json` | Les pages de démarrage, de ressources et légales (sans version). |
| `glossaire.json` | Le glossaire du service de traduction, **généré** (`npm run glossaire`), à ne pas éditer à la main. Voir `docs/traduction.md`. |

Les types sont dans `wiki-next/lib/types.ts`. Les textes sont en français (la traduction est faite dans le navigateur). Les images sont dans `wiki-next/public/images/` : le site ne peut pas lire le reste du dépôt.

## Les versions : `since` et `until`

Chaque entrée porte `since` (la première version où elle existe) et, si elle disparaît ou change, `until` (la dernière version où elle existe, incluse). `lib/donnees.ts` ne garde que les entrées qui existent dans la version affichée.

- Un nouvel objet, une nouvelle recette : une entrée avec `since` = la version en préparation.
- Un changement de comportement (une recette qui change de forme, une durée qui change) : on **ferme** l'ancienne entrée avec `until` = la dernière version où elle valait, et on **ouvre** une nouvelle entrée avec `since` = la version en préparation. Un même `id` peut donc exister deux fois, à condition que les versions ne se chevauchent pas (`npm run identifiants` le vérifie).
- Les valeurs qui varient dans une entrée (durées de fonderie par exemple) sont des listes de périodes (`Versionne`, `Periode` dans `lib/types.ts`).

## Cycle de vie d'une version

**Une version publiée est figée.** Ses données décrivent le jeu tel qu'il est sorti : on n'y change que les fautes (frappe, texte), jamais le contenu du jeu. Le site se déploie à chaque fusion dans `main` : une entrée modifiée à tort serait tout de suite fausse pour les joueurs de cette version.

Le travail courant se fait sur la **version en préparation** : l'entrée de `changelog.json` marquée `"dev": true` (en haut du fichier). Elle porte le badge « dev » dans le sélecteur et n'est pas la version « dernière » (celle de `/`).

Chaque ticket qui change le jeu met à jour les données **dans sa propre PR** : les entrées concernées (`since` = la version en préparation) et une ligne dans `added`, `changed` ou `fixed` de l'entrée de cette version dans `changelog.json` (lignes courtes écrites pour les joueurs ; le détail reste dans `CHANGELOG.md`).

### Ouvrir une version en préparation (juste après une release, exemple : 0.6.0)

1. Ajouter en haut de `wiki-next/data/changelog.json` une entrée `{ "version": "0.6.0", "dev": true, "added": [], "changed": [], "fixed": [] }`.
2. Lancer `npm run identifiants` puis `npm run build` dans `wiki-next/` : il ne doit rien casser.

### Publier la version en préparation (à la release)

1. Dans l'entrée de la version, retirer `"dev": true`, ajouter `"date"` (AAAA-MM-JJ) et relire `summary`, `added`, `changed`, `fixed` d'après la section du `CHANGELOG.md`.
2. Relire les entrées marquées `since` de cette version, puis lancer `npm run identifiants` et `npm run build` (la CI fait `Build wiki-next`).

## Ajouter ou changer du contenu

1. Écrire l'entrée dans le bon fichier de `wiki-next/data/` (`id` identique à celui du mod, `since`, texte en français) ; si elle a une image, la mettre dans `wiki-next/public/images/`.
2. Une recette générée par le mod (`./gradlew runData`) doit exister dans `recipes.json` avec le même `id` (`alloying/x` devient `x_alloying`).
3. Si un nom de jeu change ou apparaît, relancer `npm run glossaire` (clé DeepL dans `wiki-next/.env`, jamais dans Git) et ne mettre dans le commit que le résultat voulu.
4. Lancer `npm run identifiants`, puis `npm run build` et `npm run fuite`.

## L'ancien wiki Jekyll

L'ancien wiki (Jekyll, GitHub Pages) est supprimé ; ses pages restent dans l'historique Git. Le dossier `wiki/` ne contient plus que deux pages HTML écrites à la main, publiées telles quelles par `.github/workflows/pages.yml` :

- `index.html` : redirige l'ancienne adresse (`kerdanetyvan.github.io/age-of-alloys/`) vers le nouveau wiki, avec une phrase d'explication ;
- `404.html` : le même contenu, que GitHub Pages affiche pour toute adresse inconnue, donc pour les anciennes pages (`/v0.4.0/recettes/`, `/en/...`). Tout renvoie à l'accueil du nouveau wiki : les adresses ont changé, un renvoi page par page serait fragile.

Si l'adresse du nouveau wiki change, on la change dans ces deux fichiers (balise `refresh`, `canonical` et liens).

## Vérifier les identifiants et les secrets (wiki-next)

Deux commandes, à lancer dans `wiki-next/`, protègent les données du wiki.

**`npm run identifiants`** compare les `id` des JSON de `wiki-next/data/` avec ceux du mod et signale, par sujet, ce qui manque dans le wiki, ce qui est en trop, et les identifiants en double. Elle sort avec le code 1 s'il y a un écart.

| Sujet | Source côté mod | Fichier du wiki |
|---|---|---|
| Objets | clés `item.ageofalloys.<id>` de `en_us.json` | `items.json` |
| Blocs | clés `block.ageofalloys.<id>` de `en_us.json` | `blocks.json` |
| Recettes | fichiers générés de `src/generated/resources/data/ageofalloys/recipes/` (`alloying/x` devient `x_alloying`) | `recipes.json` |
| Minerais | `worldgen/placed_feature/ore_<id>` généré | `ores.json` |
| Alliages | entrées `ALLOY` de `Metal.java` | `alloys.json` |

Un même identifiant peut apparaître plusieurs fois **si les versions ne se chevauchent pas** (une recette qui change entre deux versions : `since` et `until`). Les données générées doivent être à jour (`./gradlew runData`) avant de lancer la commande.

**Les secrets du mod** (les armures `tinfoil_*`) sont déclarés dans les JSON avec `"secret": true`, sans image : la commande sait ainsi qu'ils existent, et `lib/donnees.ts` les retire dès le chargement, donc aucune page ne peut les afficher (une recette qui en cite un est retirée aussi). Le générateur de glossaire les ignore pour qu'ils ne partent pas chez le service de traduction.

**`npm run fuite`**, à lancer **après `npm run build`**, cherche les identifiants et les noms des entrées secrètes dans les pages construites (`.next/server/app`), les scripts envoyés au navigateur (`.next/static`) et `public/`, noms de fichiers compris. Elle sort avec le code 1 si elle en trouve un. Le code serveur (`.next/server/chunks`) n'est pas inspecté : les fichiers de données y sont embarqués, secrets compris, mais ce code ne sort jamais du serveur.

Quand les lancer : avant une PR qui ajoute ou renomme du contenu, et avant une release.

Limites :
- pour les objets et les blocs, la source est `en_us.json`, écrit à la main : un objet enregistré sans entrée de texte échapperait au contrôle ;
- on compare des identifiants, pas leur contenu (noms, valeurs, versions) ;
- les succès ne sont pas dans les données du wiki, donc pas comparés ;
- aucune de ces commandes ne tourne dans la CI pour l'instant : la tâche du wiki ne démarre que si `wiki-next/` change, donc elle ne verrait pas un objet ajouté seulement côté mod.

## Les thèmes clair et sombre (wiki-next)

- **Les couleurs sont des jetons** déclarés une seule fois dans `wiki-next/app/globals.css` (`@theme`, valeurs du thème clair). Le thème sombre redéfinit les valeurs de ces mêmes jetons dans le bloc `:root[data-theme="sombre"]` : les composants n'écrivent donc jamais de couleur en dur et ne connaissent pas le thème. Pour ajouter une couleur, on ajoute un jeton aux deux endroits.
- **Quatre jetons ne suivent pas le sens habituel**, parce qu'une couleur ne peut pas servir à la fois d'encre et de contour : `contour` (contour des autocollants, clair en sombre), `ombre` (leur ombre portée), `encre` (texte foncé sur fond jaune ou orange, et fonds foncés, identique dans les deux thèmes) et `papier` (texte clair sur fond foncé, identique dans les deux thèmes).
- **Les icônes d'une seule couleur** passent par `components/IconeMasque.tsx` (le fichier SVG donne la forme, un jeton donne la couleur). Les illustrations en couleurs restent des images.
- **Le choix du lecteur** (`clair`, `sombre`, `auto`, par défaut `auto` : le thème du système) est dans `localStorage` (`aoa-theme`, `lib/themeChoisi.ts`). Le thème affiché est l'attribut `data-theme="sombre"` de `<html>`, posé avant le premier affichage par le script du `<head>` de `app/layout.tsx` (`lib/scriptTheme.ts`) pour éviter un flash.

## La mesure d'audience et de performance (wiki-next)

- `app/layout.tsx` charge `<Analytics />` (`@vercel/analytics`) et `<SpeedInsights />` (`@vercel/speed-insights`). Les deux s'activent dans le tableau de bord du projet Vercel (onglets Analytics et Speed Insights) ; sans cette activation, les scripts ne se chargent pas. En local, la console du navigateur le signale : c'est normal.
- **La politique de confidentialité doit rester vraie** : `data/confidentialite.json` décrit cette mesure (données relevées, absence de cookie, empreinte supprimée après 24 heures). Si on ajoute ou retire un outil de mesure, on ajoute une **nouvelle version datée** du texte (la page montre la plus récente) au lieu de modifier l'ancienne.

## Le référencement (wiki-next)

- **Les textes** (titre et description de chaque page) sont dans `wiki-next/data/seo.json`, une entrée par route. `lib/seo.ts` fabrique à partir de là les métadonnées (adresse canonique, Open Graph, Twitter, `robots`), le sitemap, le fil d'Ariane et le texte de `llms.txt`. Une nouvelle page ajoute son entrée dans `seo.json` et appelle `metadonnees` (ou `metadonneesVersion` sous `[version]`), et ajoute `DonneesStructurees` avec `donneesPage`.
- **Règle d'indexation des versions** : chaque ancienne version est indexable et canonique d'elle-même (`/v0.3.0/recettes`), pour qu'une recherche `age of alloys v0.3.0` puisse y mener. La dernière version a pour canonique l'adresse sans préfixe (`/recettes`) et `/v0.4.0/recettes` y renvoie. La version en préparation (`dev: true` dans `changelog.json`) est en `noindex` et absente du sitemap : elle devient indexable quand on retire `dev` à la release, sans autre changement.
- **Les fichiers** : `app/robots.ts` (tout autorisé sauf `/api/`), `app/sitemap.ts` (toutes les versions publiées), `app/llms.txt/route.ts`. Les adresses sont celles de `URL_SITE` dans `lib/seo.ts` : à changer ici si le domaine change.
- **L'identité et les dates** (données structurées, `lib/seo.ts`) : `EDITEUR` décrit qui publie le site (nom, site personnel, profil GitHub en `sameAs`) et sert d'`author` et de `publisher` au `WebSite`. `donneesPage` ajoute à chaque page un nœud `WebPage` avec `dateModified` : la date de la version affichée dans `changelog.json`, ou celle de la dernière version publiée pour les pages sans version ; rien pour la version en préparation, qui n'a pas de date. **Pas d'e-mail** dans ces blocs (il est déjà dans les mentions légales). **Pas de page « À propos »** : les crédits et les mentions légales disent déjà qui édite le site. Quand les pages CurseForge et Modrinth seront publiques (ticket #206), on ajoute leurs adresses à `sameAs` dans `EDITEUR`.
- **L'image de partage** est `public/images/accueil/bloc-1-metaux.png` (`IMAGE_PARTAGE` dans `lib/seo.ts`).
- **Mesurer** : `geo audit --url <site>` (paquet pip `geo-optimizer-skill`) et Lighthouse (`npx lighthouse <url>`) sur le site en ligne. Les descriptions des pages ne doivent rien révéler de ce que le wiki cache (voir `npm run fuite`).

## Les en-têtes de sécurité (wiki-next)

- **Où** : la fonction `headers()` de `wiki-next/next.config.ts` envoie, sur toutes les réponses, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` et une `Content-Security-Policy` partielle (`frame-ancestors`, `base-uri`, `form-action`, `object-src`). Un outil de mesure ou un service externe qui a besoin d'une autorisation de plus (un cadre, une API appelée par le navigateur) se règle là.
- **Pas de `script-src` pour l'instant** : une CSP qui bloque les scripts inline demande un « nonce » unique par requête, donc un rendu dynamique de toutes les pages. Cela supprimerait le pré-rendu statique (`cacheComponents`) et la performance qui va avec. Autoriser `'unsafe-inline'` ne protégerait presque pas. La CSP complète est donc reportée.
- **`Strict-Transport-Security` est laissé à Vercel** : on n'ajoute ni `includeSubDomains` ni `preload`, car le site est un sous-domaine d'un domaine personnel et ces options s'appliqueraient à tous ses sous-domaines (le `preload` est quasi irréversible).
- **Vérifier** : `curl -I <adresse>` doit montrer les en-têtes ci-dessus, et Lighthouse « bonnes pratiques » doit rester à 100.
