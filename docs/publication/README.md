# Publier le mod sur CurseForge et Modrinth

Tickets #70 (parent), #205 (CurseForge) et #206 (Modrinth). **État :** la page CurseForge est [publiée](https://www.curseforge.com/minecraft/mc-mods/age-of-alloys), avec le fichier de la v0.4.0 en bêta ; la page Modrinth attend la fin de sa review. Ce dossier contient ce qu'il faut pour créer les deux pages du mod **sans publier de fichier tout de suite**. Rien ici n'est publié automatiquement : ce sont des textes et des réglages à saisir dans les formulaires des plateformes.

## Le plan

1. Créer un compte sur chaque plateforme et le projet **en brouillon** (pas encore soumis).
2. Remplir la page avec la [description commune](description.md) (générale, sans version de Minecraft ni de Forge, pour donner envie), les réglages de [modrinth.md](modrinth.md) et [curseforge.md](curseforge.md), les images ci-dessous et la fiche technique.
3. **Vérifier si le projet peut être soumis à la modération sans fichier.**
   - Si oui : on soumet les pages, et on publiera le fichier de la **v1.0.0** quand les testeurs auront validé.
   - Si une plateforme exige un fichier : on y envoie le jar de la **v0.3.0, marqué bêta** (release GitHub existante), et la v1.0.0 arrivera comme nouvelle version.
4. Me donner le lien de chaque page : j'ajoute son badge et son lien aux README. CurseForge est fait (#205) ; Modrinth suivra quand sa page sera approuvée (#206).

> Je n'ai pas vérifié ce que chaque plateforme exige pour soumettre un projet (fichier, taille d'image, longueur du résumé, catégories exactes). Les points marqués « à vérifier » sont à confirmer dans le formulaire.

## Le changelog de chaque version

La description ne parle pas des versions : c'est le **changelog du fichier** qui dit ce qui est nouveau, à chaque publication. On reprend les notes de la release GitHub de la version (déjà écrites en anglais pour les joueurs, voir le skill `release`), sans numéro de ticket. Les plateformes affichent ce changelog sur l'onglet des fichiers.

## Fiche technique

| Champ | Valeur |
|---|---|
| Nom | Age of Alloys |
| Identifiant / slug | `ageofalloys` (si libre) |
| Licence | All Rights Reserved. Sur Modrinth, probablement une licence personnalisée : à vérifier. |
| Loader | Forge |
| Version de Minecraft | 1.20.1 (Forge 47.x, Java 17) |
| Côtés | Client et serveur (le mod charge sur les deux : `clientSideOnly` n'est pas activé) |
| Catégories proposées | Équipement / outils et armes, génération du monde (minerais), aventure : à choisir parmi celles que propose chaque plateforme |
| Code source | https://github.com/KerdanetYvan/age-of-alloys |
| Suivi des problèmes | https://github.com/KerdanetYvan/age-of-alloys/issues |
| Wiki | https://kerdanetyvan.github.io/age-of-alloys/ (français), `/en/` (anglais) |
| Statut des fichiers | Bêta |

## Images

| Image | Fichier | Usage |
|---|---|---|
| Logo carré 512×512 | `docs/assets/platform/logo-512.png` | Icône du projet. Agrandi sans lissage (×4) depuis le logo 128×128 pour garder le pixel art net. |
| Bannière 1280×320 | `docs/assets/banner.png` | Galerie, en-tête de la description |
| Image sociale 1280×640 | `docs/assets/social.png` | Galerie, partage |

À vérifier : les tailles et poids acceptés par chaque plateforme.

### Captures d'écran à prendre en jeu

Je ne peux pas lancer le jeu : ce sont **vos** captures. Une galerie de quelques images suffit.

1. La fonderie ouverte, pendant une fonte (la flamme et la flèche visibles).
2. Les lingots de bronze, duralumin et acier côte à côte (onglet créatif « Age of Alloys »).
3. Un joueur en armure de chaque alliage.
4. Un filon de minerai dans une grotte.
5. Les outils des trois alliages.

Des captures de recettes (par exemple celle de la fonderie) sont aussi sur le [wiki](https://kerdanetyvan.github.io/age-of-alloys/v0.3.0/recettes/).

## Règles à respecter

- Les textures du mod dérivent en partie de celles de Minecraft (Mojang/Microsoft). La description le dit, et précise que le produit n'est pas officiel. Relire les règles d'usage de contenu de Mojang pour les captures.
- Ne rien promettre de reporté : compatibilité avec d'autres mods, succès, livre de recettes. La description les cite comme « prévus ».
- Le mod est en bêta : le dire dans la description et marquer les fichiers comme bêta.
