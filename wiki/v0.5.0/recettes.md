---
layout: default
title: Recettes
permalink: /v0.5.0/recettes/
alt: /en/v0.5.0/recipes/
lang: fr
version: v0.5.0
key: recipes
---
{% assign vk = page.version | replace: ".", "_" %}{% assign recipes = site.data.recipes[vk] %}

# Les recettes

Toutes les recettes du mod, comme à l'écran du jeu. Les recettes d'établi se débloquent dès qu'on possède un de leurs ingrédients, et celles de la fonderie sont aussi dans son [livre de recettes]({{ '/v0.5.0/fonderie/' | relative_url }}#le-livre-de-recettes). Les objets des cases alternent quand plusieurs conviennent.

## Les fonderies {#fonderie}

À l'établi. Ces recettes se débloquent dès qu'on possède des briques de pierre, un seau ou de la pierre lisse (fonderie), des briques du Nether ou du blackstone (haute fonderie). Fonctionnement : [la fonderie]({{ '/v0.5.0/fonderie/' | relative_url }}).

<div class="cards">
{% for r in recipes.bench %}{% include craft.html r=r %}{% endfor %}
</div>

## Fondre les minerais

L'objet brut et les deux blocs de minerai (pierre et abîmes) se fondent en lingot : **10 s au four, 5 s au haut fourneau.**

<div class="cards cards-small">
{% for r in recipes.smelt %}{% include smelt.html r=r %}{% endfor %}
</div>

## Le charbon purifié {#charbon-purifie}

Du **charbon** cuit au four (**20 s**) ou au haut fourneau (**10 s**). Le charbon de bois n'en donne pas. Il sert à l'[acier]({{ '/v0.5.0/acier/' | relative_url }}).

<div class="cards cards-small">
{% for r in recipes.purify %}{% include smelt.html r=r %}{% endfor %}
</div>

## Les alliages {#alliages}

Dans [la fonderie]({{ '/v0.5.0/fonderie/' | relative_url }}) (la [haute fonderie]({{ '/v0.5.0/fonderie/' | relative_url }}#deux-fonderies) pour l'acier). Chaque recette dure **10 secondes** et demande un **niveau de chaleur** : voir [la chaleur]({{ '/v0.5.0/fonderie/' | relative_url }}#la-chaleur). La case du bas est le combustible. Les trois alliages sont présentés ensemble sur la page [Alliages]({{ '/v0.5.0/alliages/' | relative_url }}).

<div class="cards">
{% for r in recipes.foundry %}{% include foundry.html r=r %}{% endfor %}
</div>

Les lingots sont reconnus par leur tag (`forge:ingots/<métal>`) : un lingot de cuivre, d'étain, de fer ou d'un autre mod qui porte le même tag convient. Fiches : [bronze]({{ '/v0.5.0/bronze/' | relative_url }}), [duralumin]({{ '/v0.5.0/duralumin/' | relative_url }}), [acier]({{ '/v0.5.0/acier/' | relative_url }}).

## Outils et armes

À l'établi, pour le bronze et l'acier. Les formes sont celles de Minecraft : un outil de fer se fabrique de la même manière. Les lingots et le résultat alternent entre bronze et acier : **la forme est la même pour les deux**. Le duralumin se fabrique autrement, [à la table de forgeron](#forgeron).

<div class="cards">
{% for r in recipes.tools %}{% include craft.html r=r %}{% endfor %}
</div>

## Armures

À l'établi, même principe (bronze et acier).

<div class="cards">
{% for r in recipes.armor %}{% include craft.html r=r %}{% endfor %}
</div>

## Le duralumin : table de forgeron {#forgeron}

Le duralumin ne se fabrique pas à l'établi : c'est une **amélioration**, comme la netherite. À la table de forgeron, une **pièce de fer** (casque, plastron, jambières, bottes, pioche, hache, pelle, houe ou épée), un **modèle de forge en duralumin** et **un lingot de duralumin** donnent la même pièce en duralumin, avec ses enchantements. Le modèle se trouve dans les coffres d'épave et dans les forges des villages, et se copie avec du bronze.

<div class="cards cards-small">
<figure class="card card-small">
  <figcaption>Amélioration</figcaption>
  <div class="flow" aria-hidden="true">
    {% include slot.html ids="duralumin_upgrade_smithing_template" %}<span class="arrow">+</span>{% include slot.html ids="duralumin_ingot" %}<span class="arrow">&rarr;</span>{% include slot.html ids="duralumin_pickaxe,duralumin_chestplate,duralumin_sword,duralumin_boots" %}
  </div>
  <p class="card-text">1 modèle + 1 pièce de fer + 1 lingot de duralumin</p>
</figure>
<figure class="card card-small">
  <figcaption>Copier le modèle</figcaption>
  <div class="flow" aria-hidden="true">
    {% include slot.html ids="bronze_ingot" n=7 %}<span class="arrow">+</span>{% include slot.html ids="duralumin_upgrade_smithing_template" %}<span class="arrow">+</span>{% include slot.html ids="smooth_stone" %}<span class="arrow">&rarr;</span>{% include slot.html ids="duralumin_upgrade_smithing_template" n=2 %}
  </div>
  <p class="card-text">À l'établi : 7 lingots de bronze + 1 modèle + 1 pierre lisse</p>
</figure>
</div>

## Les blocs {#blocs}

À l'établi : **neuf lingots** (ou **neuf objets bruts**) remplissent la grille et font un bloc. Dans l'autre sens, **un bloc seul** dans la grille rend ses neuf objets.

<div class="cards">
{% for b in recipes.blocks %}{% include block.html b=b %}{% endfor %}
</div>

## Réparer

À l'enclume, avec un lingot de l'alliage. Les outils et les armures se réparent aussi en les combinant entre eux.
