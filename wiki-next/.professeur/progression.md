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
