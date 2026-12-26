# Traduction automatique du wiki-next

Le wiki est écrit en français. Les autres langues (anglais, espagnol, allemand) sont traduites automatiquement, à la volée, par le service **DeepL**. Ce document décrit la route de traduction du site et la façon dont les pages l'utilisent. La politique de confidentialité décrit ce service (voir `data/confidentialite.json`, où la dernière version de la liste est celle qui s'affiche) : si la façon de traduire change, ajoute une nouvelle version datée à la fin de la liste.

## Pourquoi DeepL API Free

- Offre gratuite : l'API Free donne un quota mensuel de caractères et **s'arrête au lieu de facturer** quand il est atteint. Aucun risque de coût. Le quota du compte du projet était de 1 000 000 de caractères par mois au moment de la mise en place (`GET /v2/usage`).
- Gère le français vers l'anglais, l'espagnol et l'allemand.
- Les pages n'appellent jamais DeepL elles-mêmes : elles appellent la route du site, qui garde la clé secrète et ne transmet que du texte. DeepL ne voit donc ni l'adresse IP ni aucune donnée des lecteurs.

Les offres gratuites de Google Cloud Translation et d'Azure n'ont pas été comparées (leurs conditions actuelles n'ont pas pu être confirmées).

## La route

`POST /api/traduire`, avec le corps JSON `{ "langue": "en" | "es" | "de", "textes": ["…", "…"] }`. Elle répond `{ "textes": [...] }` dans le même ordre.

| Statut | Cas |
|---|---|
| 200 | Traduction réussie |
| 400 | JSON invalide, langue inconnue, liste de textes vide ou qui contient autre chose que du texte |
| 403 | La requête ne vient pas d'une page du site (en-tête `Origin` absent ou d'un autre site) |
| 413 | Plus de 50 textes, plus de 5 000 caractères au total, ou corps de plus de 50 000 caractères |
| 429 | Quota mensuel du service atteint |
| 503 | Clé absente, clé refusée ou service en panne |

Une page qui reçoit autre chose que 200 doit afficher le texte français d'origine.

Fichiers : `app/api/traduire/route.ts` (validation et limites), `lib/traduction.ts` (appel de DeepL, cache, glossaire).

## Cache et regroupement

Chaque texte est traduit une seule fois par langue, pour tous les lecteurs, grâce au cache serveur de Next.js (`use cache: remote`, durée maximale). Sur Vercel, ce cache est partagé entre toutes les instances ; en local il est en mémoire. Une erreur n'est jamais mise en cache. Un texte modifié, même d'une lettre, est une nouvelle entrée : l'ancienne reste simplement inutilisée.

Les textes d'une requête qui ne sont pas en cache partent ensemble dans **une seule requête vers DeepL** (une petite file d'attente de 15 ms dans `lib/traduction.ts`). DeepL refuse (429) beaucoup de petites requêtes simultanées, et une requête groupée est bien plus rapide ; en cas de 429, la requête est retentée avec une pause croissante.

## Dans les pages

Le français est la langue de référence : les pages sont toujours envoyées en français. Si le lecteur choisit une autre langue dans les réglages (EN, ES, DE), `components/TraducteurPage.tsx` (monté dans `app/layout.tsx`) traduit le texte déjà affiché avec `lib/traducteurDom.ts` :

- les nœuds de texte de la page et les attributs `alt`, `aria-label`, `title` et `placeholder` sont envoyés à la route par lots (50 textes et 4 500 caractères au plus) puis remplacés ;
- le texte d'origine est gardé : revenir au français remet exactement la page d'origine, sans recharger ;
- ce qui apparaît ensuite (changement de page, fenêtre d'une recette, recherche) est traduit aussi ;
- les nombres et les textes sans mot ne sont pas traduits, ni les éléments marqués `translate="no"` (par exemple les boutons de langue) ;
- une traduction obtenue est gardée pour la visite : changer de page ne la redemande pas ;
- si la route répond autre chose que 200, le français reste affiché et le panneau de réglages indique « Traduction indisponible, texte en français. » ;
- la langue choisie est mémorisée dans le navigateur (`localStorage`, clé `aoa-langue`) et l'attribut `lang` de la page la suit.

Pour qu'un texte ne soit pas traduit, ajoute `translate="no"` à son élément.

## Glossaire

`data/glossaire.json` a deux listes :

- `conserver` : des termes qui ne sont jamais traduits (« Age of Alloys »). La recherche ignore la casse.
- `noms` : les noms français des objets et des blocs du mod avec leur **nom officiel en anglais** (celui du `en_us.json` du mod). Pour toute langue autre que le français, le nom est remplacé avant l'envoi par le nom anglais, protégé de la traduction : c'est aussi ce que voient en jeu les joueurs espagnols et allemands, le mod n'ayant pas d'autre traduction. Ça évite par exemple « lingot de bronze » devenu « Bronzeblock ».

Les termes sont entourés d'une balise `<x>` que DeepL est configuré pour ignorer. Les noms du jeu de base (Minecraft) restent traduits par DeepL.

`noms` est généré, ne le modifie pas à la main : lance `npm run glossaire` dans `wiki-next/` quand un objet ou un bloc est ajouté ou renommé (le script lit `data/items.json`, `data/blocks.json` et le `en_us.json` du mod, puis échoue si un nom anglais manque), et commite le résultat, car Vercel ne voit pas le dossier du mod. Pour `conserver`, modifie le fichier à la main.

Un texte déjà traduit en cache ne profite pas d'un glossaire modifié après coup : seule une nouvelle formulation du texte le met à jour.

## Limites d'usage

- Dans le code : 50 textes et 5 000 caractères par requête, langues en liste fixe, refus des requêtes sans l'origine du site. Le contrôle d'origine n'arrête pas un appelant déterminé (l'en-tête peut être falsifié) : les vraies protections sont le quota de DeepL et la limitation de débit de Vercel.
- **À faire une fois sur Vercel** (tableau de bord du projet, section Firewall, règle de limitation de débit) : limiter `POST /api/traduire` à une soixantaine de requêtes par minute et par adresse IP (une page demande quelques requêtes à la suite). Cela se règle dans le tableau de bord, pas dans le code.

## Configuration

| Variable | Rôle |
|---|---|
| `DEEPL_API_KEY` | Clé de l'API DeepL. Une clé de l'offre gratuite se termine par `:fx`. |
| `DEEPL_API_URL` | Facultative. Remplace l'adresse de DeepL, pour tester avec un faux service. |

En local, mets la clé dans `wiki-next/.env.local` (ou `.env`) : ces fichiers sont ignorés par Git, seul `.env.example` (sans valeur) est suivi. Sur Vercel, ajoute `DEEPL_API_KEY` dans Settings, Environment Variables, pour Production et Preview. La clé est lue à la requête : le build et la CI n'en ont pas besoin.

## Tester

- Sans clé, la route répond 503.
- Avec la clé, depuis une page du site ou avec `curl` en envoyant l'en-tête `Origin` du site :

```
curl -X POST http://localhost:3000/api/traduire \
  -H "Content-Type: application/json" -H "Origin: http://localhost:3000" \
  -d '{"langue":"en","textes":["Le lingot de bronze est un alliage."]}'
```

- Pour ne rien consommer du quota, un petit faux serveur qui répond comme DeepL (`POST /v2/translate`, `GET /v2/usage`) et `DEEPL_API_URL=http://localhost:<port>` suffisent à tester les erreurs et le cache.
