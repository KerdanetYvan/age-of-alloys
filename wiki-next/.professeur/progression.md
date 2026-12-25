# Progression

### Lecture de TypeScript (TypeScript)
- Domaine : spécifique
- Statut : Déclaré
- Mis à jour : 2026-12-17
- Indice : déclaré à la calibration (lit souvent du TS dans des projets vibecodés, écrit peu)

### Composants et pages Next.js (Next.js)
- Domaine : spécifique
- Statut : Déclaré
- Mis à jour : 2026-12-17
- Indice : déclaré à la calibration (utilise souvent Next.js et React)

### Annotation de type des props et déstructuration (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-22
- Indice : a typé seul `GroupeNouveautes.tsx` et `Tuile.tsx` (string, boolean, Array<string>) sans exemple

### Types union de littéraux (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-22
- Indice : a typé seul `Navigation` (courant), `CartePlateforme` (plateforme), `Logo` (taille) avec des unions de littéraux; a repéré lui-même pourquoi la faute "ressource" passait

### Types de tableaux (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-22
- Indice : a écrit seul `puces: Array<string>` dans `GroupeNouveautes.tsx`

### Props optionnelles et valeur par défaut (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-22
- Indice : a placé seul `kind?:` dans `Bouton.tsx` et `taille?:` dans `Logo.tsx`

### Typer `children` avec `ReactNode` (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-22
- Indice : a trouvé `ReactNode` et `ReactElement` dans la doc React, a écrit `import type { ReactNode }` dans `Nouveautes.tsx`

### Intersection de types `&` (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-25
- Indice : a choisi `&` seul pour partager `Skeleton` entre `Item`, `Block`, `Ore` et `Alloy`, et l'a compris par analogie avec l'héritage

### Types utilitaires `Omit` (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-25
- Indice : après une explication, a écrit seul `VanillaItem = Omit<Item, ...>` puis `Recipe = Omit<Skeleton, "name"> & {...}`

### Types d'objets imbriqués et champs facultatifs (TypeScript)
- Domaine : spécifique
- Statut : Confirmé
- Mis à jour : 2026-12-25
- Indice : a écrit `Ingredient[]` dans `Recipe` et le bon jeu de champs de `Ore` et `Alloy` ; avait d'abord rendu `heat` et `time` obligatoires, corrigé après le contre-exemple des recettes d'établi

### Types des fichiers JSON importés (TypeScript)
- Domaine : spécifique
- Statut : Vu
- Mis à jour : 2026-12-25
- Indice : expliqué (un JSON type ses textes en `string`, d'où le cast pour `kind`), pas encore pratiqué seul

### Type d'accès indexé `T["champ"]` (TypeScript)
- Domaine : spécifique
- Statut : Vu
- Mis à jour : 2026-12-25
- Indice : expliqué pour dériver `Onglet` de `SectionNav["id"]` ; les types ont finalement été écrits par Claude à la demande de l'utilisateur (il recopiait sans réfléchir)
