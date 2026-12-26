# Traduction automatique du wiki-next

Le wiki est écrit en français. Les autres langues (anglais, espagnol, allemand) sont traduites automatiquement, à la volée, par le service **DeepL**. Ce document décrit la route de traduction du site ; l'affichage dans les pages (réglage de langue) est traité dans le ticket #296, et la politique de confidentialité dans #297.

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

## Cache

Chaque texte est traduit une seule fois par langue, pour tous les lecteurs, grâce au cache serveur de Next.js (`use cache: remote`, durée maximale). Sur Vercel, ce cache est partagé entre toutes les instances ; en local il est en mémoire. Une erreur n'est jamais mise en cache. Un texte modifié, même d'une lettre, est une nouvelle entrée : l'ancienne reste simplement inutilisée.

## Glossaire

`data/glossaire.json` liste les termes qui ne doivent pas être traduits (aujourd'hui seulement « Age of Alloys »). Ils sont entourés d'une balise `<x>` que DeepL est configuré pour ignorer. Ajouter un terme suffit ; le cache de ce terme dans les phrases déjà traduites ne se met pas à jour tout seul.

Limite connue : DeepL peut mal traduire un terme du jeu (par exemple « lingot » traduit par « Block » en allemand lors d'un essai). Si cela gêne, la suite logique est un vrai glossaire DeepL ou l'usage des noms officiels de `en_us.json` du mod.

## Limites d'usage

- Dans le code : 50 textes et 5 000 caractères par requête, langues en liste fixe, refus des requêtes sans l'origine du site. Le contrôle d'origine n'arrête pas un appelant déterminé (l'en-tête peut être falsifié) : les vraies protections sont le quota de DeepL et la limitation de débit de Vercel.
- **À faire une fois sur Vercel** (tableau de bord du projet, section Firewall, règle de limitation de débit) : limiter `POST /api/traduire` à quelques dizaines de requêtes par minute et par adresse IP. Cela se règle dans le tableau de bord, pas dans le code.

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
