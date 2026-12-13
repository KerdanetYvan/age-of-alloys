---
layout: default
title: Accueil
permalink: /v0.5.0/
alt: /en/v0.5.0/
lang: fr
version: v0.5.0
key: home
---

# Age of Alloys

**Le meilleur de chaque métal.** Age of Alloys est un mod Minecraft (Forge 1.20.1) qui ajoute des **alliages**, et avec eux de nouveaux outils, armes et armures. On trouve les métaux dans le monde, on les mélange dans une **fonderie**, et on forge du **bronze**, du **duralumin** et de l'**acier**, qui ont chacun leur [caractère]({{ '/v0.5.0/alliages/' | relative_url }}).

> **État du mod :** pré-release de test (v0.5.0). Tout se joue en survie, avec un guide en jeu (les succès) et un livre de recettes pour la fonderie, mais attendez-vous à quelques aspérités. La compatibilité avec d'autres mods viendra plus tard.

## Les trois alliages

<div class="alloy-cards">
{% include alloy-card.html alloy="bronze" %}
{% include alloy-card.html alloy="duralumin" %}
{% include alloy-card.html alloy="steel" %}
</div>

La page [Alliages]({{ '/v0.5.0/alliages/' | relative_url }}) les présente côte à côte, avec leurs recettes et leur caractère.

{% if site.data.news[page.version] %}
## Les news de {{ page.version }}

{% include news.html version=page.version %}
{% endif %}
Toutes les versions : [l'historique]({{ '/historique/' | relative_url }}).

## Installation

Il faut Minecraft **1.20.1** et **Forge 47.x** (Java 17).

1. Installer Forge pour Minecraft 1.20.1.
2. Télécharger le fichier `ageofalloys-<version>.jar` depuis la page des [releases](https://github.com/KerdanetYvan/age-of-alloys/releases).
3. Le déposer dans le dossier `mods` du jeu.

Pour la suite, direction [Comment jouer]({{ '/v0.5.0/comment-jouer/' | relative_url }}).

## Le plan du wiki

| Page | Contenu |
|---|---|
| [Comment jouer]({{ '/v0.5.0/comment-jouer/' | relative_url }}) | Les premiers pas en survie, étape par étape, avec le guide en jeu |
| [Minerais]({{ '/v0.5.0/minerais/' | relative_url }}) | Où trouver l'étain, l'aluminium, le magnésium et le manganèse |
| [Alliages]({{ '/v0.5.0/alliages/' | relative_url }}) | Le bronze, le duralumin et l'acier côte à côte, avec leurs fiches |
| [Fonderie]({{ '/v0.5.0/fonderie/' | relative_url }}) | Comment elle marche, son livre de recettes et la chaleur du combustible |
| [Objets]({{ '/v0.5.0/objets/' | relative_url }}) | Tous les objets et leurs chiffres, les blocs, les traits |
| [Recettes]({{ '/v0.5.0/recettes/' | relative_url }}) | Toutes les recettes : fonderie, alliages, charbon purifié, blocs, outils, armes, armures |
| [Historique]({{ '/historique/' | relative_url }}) | Les news de toutes les versions |

Le code est sur [GitHub](https://github.com/KerdanetYvan/age-of-alloys), et le mod a sa page sur [CurseForge](https://www.curseforge.com/minecraft/mc-mods/age-of-alloys). Certaines textures dérivent de celles de Minecraft (propriété de Mojang/Microsoft).
