# Le wiki : organisation et nouvelle version

Le wiki (GitHub Pages) est dans `wiki/` et se construit avec Jekyll (`.github/workflows/pages.yml`). Il est organisé **par version du mod** : un jeu de pages par version, en français et en anglais.

| | Français | Anglais |
|---|---|---|
| Accueil du site | `/` | `/en/` |
| Une version | `/v0.3.0/...` | `/en/v0.3.0/...` |
| Historique (toutes les versions) | `/historique/` | `/en/history/` |

`/` et `/en/` redirigent vers la version marquée `latest`.

## Les pages d'une version

Menu : Accueil, Comment jouer, Minerais, Fonderie, Objets, Recettes, Historique.

| `key` | FR | EN | Contenu |
|---|---|---|---|
| `home` | `index.md` | `index.md` | Introduction, état du mod, **news de la version**, installation, plan du wiki |
| `howto` | `comment-jouer.md` | `how-to-play.md` | Premiers pas en survie |
| `ores` | `minerais.md` | `ores.md` | Où creuser |
| `foundry` | `fonderie.md` | `foundry.md` | Fonctionnement et chaleur |
| `items` | `objets.md` | `items.md` | Catalogue et tableaux comparatifs |
| `recipes` | `recettes.md` | `recipes.md` | Toutes les recettes |
| `bronze`, `duralumin`, `steel` | `bronze.md`... | `bronze.md`... | Fiches des alliages, rattachées au menu « Objets » (`nav: items`) |

L'**Historique** n'a pas de version : une seule page par langue, à la racine (`wiki/historique.md`, `wiki/en/history.md`).

## Fichiers

- `wiki/_data/versions.yml` : la liste des versions, celle qui est `latest` et celle qui est en préparation (`dev`).
- `wiki/_data/news.yml` : les news de chaque version (FR et EN), lignes courtes écrites pour les joueurs, rangées en `added`, `changed`, `fixed`. Elles s'affichent sur l'accueil de la version et dans l'historique. Le détail reste dans `CHANGELOG.md`.
- `wiki/_data/nav.yml` : le menu (une fois par langue). Les adresses y sont relatives à la version.
- `wiki/_layouts/default.html` : la mise en page, le sélecteur de version, les bandeaux « ancienne version » et « en préparation ».
- `wiki/_includes/news.html` : la liste de news d'une version.

Chaque page porte dans son en-tête : `version` (ex. `v0.3.0`, absent pour l'historique), `key` (identifiant de la page, le même dans toutes les versions et les deux langues), `permalink`, `alt` (la même page dans l'autre langue), `lang`, et `nav` si la page doit surligner un autre élément du menu. Le sélecteur utilise `key` pour garder la même page en changeant de version ; si la page n'existe pas dans l'autre version, il mène à l'accueil de cette version.

## Cycle de vie d'une version

**Une version publiée est figée.** Ses pages décrivent le jeu tel qu'il est sorti : on n'y change que les fautes (frappe, lien cassé), jamais le contenu du jeu. Le site se publie à chaque fusion dans `main`, donc toute modification d'une version publiée est en ligne tout de suite.

Le travail courant se fait sur la **version en préparation** (`dev: true` dans `versions.yml`) :

- Elle n'est pas dans le sélecteur de version, n'est pas `latest`, et ses pages affichent un bandeau « en préparation ». Elles restent accessibles par leur adresse.
- Chaque ticket qui change le jeu met à jour ses pages **dans sa propre PR** (recette, chaleur, succès, objets...).
- Les données qui changent d'une version à l'autre sont par version : `wiki/_data/recipes/<version>.yml` (point remplacé par un tiret bas : `v0_5_0.yml`). Chaque page de recettes ou d'alliage commence par `{% assign vk = page.version | replace: ".", "_" %}{% assign recipes = site.data.recipes[vk] %}`. La clé `alloys` du fichier liste les alliages dont les lingots (et les pièces) alternent dans les grilles.
- Les fichiers `icons.yml`, `alloys.yml`, `ores.yml`, `traits.yml` sont communs : on n'y fait qu'ajouter.

### Ouvrir une version en préparation (juste après une release, exemple : v0.6.0)

1. Copier `wiki/v0.5.0/` vers `wiki/v0.6.0/` et `wiki/en/v0.5.0/` vers `wiki/en/v0.6.0/`, et `wiki/_data/recipes/v0_5_0.yml` vers `v0_6_0.yml`.
2. Dans les pages copiées, remplacer `v0.5.0` par `v0.6.0` (`version`, `permalink`, `alt` et les liens internes).
3. Dans `wiki/_data/versions.yml`, ajouter `- { id: v0.6.0, dev: true }` en haut.
4. Vérifier le build, comme pour toute PR (`Build wiki`).

### Publier la version en préparation (à la release)

1. Dans `wiki/_data/news.yml`, ajouter la version **en haut** (date, textes FR et EN), d'après la section du `CHANGELOG.md`.
2. Dans `wiki/_data/versions.yml`, retirer `dev: true` de la version et déplacer `latest: true` dessus.
3. Relire les pages une dernière fois, puis vérifier le build (`Build wiki`).

## Les recettes en images

La page Recettes montre les interfaces du jeu (grille de l'établi, écran de la fonderie) avec les icônes aux bonnes cases.

- `wiki/_data/recipes/<version>.yml` : les recettes de la version, communes au français et à l'anglais (grille, ingrédients, quantités, chaleur). `A` dans une grille veut dire « un lingot d'alliage » : bronze, duralumin et acier alternent.
- `wiki/_data/icons.yml` : pour chaque icône, le fichier de `wiki/assets/items/` et son nom en français et en anglais.
- `wiki/_includes/` : `craft.html` (établi), `foundry.html` (fonderie), `smelt.html` (fonte), `slot.html` (une case).
- Les blocs (briques de pierre, pierre lisse, bloc de charbon, fonderie, minerais) sont affichés en cube comme dans l'inventaire : `java wiki/_tools/BlockIcons.java <client-extra.jar> src/main/resources/assets/ageofalloys/textures wiki/assets/items` les redessine à partir des textures de leurs faces (à relancer si une texture change).
- `wiki/assets/gui/` : les images d'interface (écran de la fonderie du mod, établi de Minecraft), découpées et agrandies en CSS.
- Origine des images : les textures du mod viennent de `src/main/resources/assets/ageofalloys/textures/` ; celles de Minecraft (bâton, lingots de cuivre et de fer, charbon, seau, briques de pierre, établi, etc.) sont extraites du jeu (`client-extra.jar`) et appartiennent à Mojang/Microsoft. Le pied de page précise que le site n'est pas officiel.

## Vérifier les identifiants et les secrets (wiki-next)

Deux commandes, à lancer dans `wiki-next/`, protègent les données du nouveau wiki. Le ticket #253 réécrira le reste de cette page pour `wiki-next` ; cette section est volontairement autonome.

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
