---
layout: default
title: Recipes
permalink: /en/v0.5.0/recipes/
alt: /v0.5.0/recettes/
lang: en
version: v0.5.0
key: recipes
---
{% assign vk = page.version | replace: ".", "_" %}{% assign recipes = site.data.recipes[vk] %}

# The recipes

Every recipe of the mod, as on the screen of the game. The crafting table recipes unlock as soon as you hold one of their ingredients, and the foundry ones are also in its [recipe book]({{ '/en/v0.5.0/foundry/' | relative_url }}#the-recipe-book). The items in the cells alternate when several fit.

## The foundries {#foundry}

At a crafting table. These recipes unlock as soon as you hold stone bricks, a bucket or smooth stone (foundry), nether bricks or blackstone (high foundry). How it works: [the foundry]({{ '/en/v0.5.0/foundry/' | relative_url }}).

<div class="cards">
{% for r in recipes.bench %}{% include craft.html r=r %}{% endfor %}
</div>

## Smelting the ores

The raw item and both ore blocks (stone and deepslate) smelt into an ingot: **10 s in a furnace, 5 s in a blast furnace.**

<div class="cards cards-small">
{% for r in recipes.smelt %}{% include smelt.html r=r %}{% endfor %}
</div>

## Purified coal {#purified-coal}

**Coal** cooked in a furnace (**20 s**) or a blast furnace (**10 s**). Charcoal does not give any. It is used for [steel]({{ '/en/v0.5.0/steel/' | relative_url }}).

<div class="cards cards-small">
{% for r in recipes.purify %}{% include smelt.html r=r %}{% endfor %}
</div>

## The alloys {#alloys}

In [the foundry]({{ '/en/v0.5.0/foundry/' | relative_url }}) (the [high foundry]({{ '/en/v0.5.0/foundry/' | relative_url }}#two-foundries) for steel). Each recipe takes **10 seconds** and asks for a **heat level**: see [heat]({{ '/en/v0.5.0/foundry/' | relative_url }}#heat). The bottom cell is the fuel. The three alloys are presented together on the [Alloys]({{ '/en/v0.5.0/alloys/' | relative_url }}) page.

<div class="cards">
{% for r in recipes.foundry %}{% include foundry.html r=r %}{% endfor %}
</div>

The ingots are recognized by their tag (`forge:ingots/<metal>`): a copper, tin, iron ingot or one from another mod that carries the same tag works. Sheets: [bronze]({{ '/en/v0.5.0/bronze/' | relative_url }}), [duralumin]({{ '/en/v0.5.0/duralumin/' | relative_url }}), [steel]({{ '/en/v0.5.0/steel/' | relative_url }}).

## Tools and weapons

At a crafting table, for bronze and steel. The shapes are Minecraft's: an iron tool is crafted the same way. The ingots and the result alternate between bronze and steel: **the shape is the same for both**. Duralumin is made another way, [at a smithing table](#smithing).

<div class="cards">
{% for r in recipes.tools %}{% include craft.html r=r %}{% endfor %}
</div>

## Armor

At a crafting table, same principle (bronze and steel).

<div class="cards">
{% for r in recipes.armor %}{% include craft.html r=r %}{% endfor %}
</div>

## Duralumin: smithing table {#smithing}

Duralumin is not crafted at a crafting table: it is an **upgrade**, like netherite. At a smithing table, an **iron piece** (helmet, chestplate, leggings, boots, pickaxe, axe, shovel, hoe or sword), a **duralumin smithing template** and **a duralumin ingot** give the same piece in duralumin, with its enchantments. The template is found in shipwreck chests and village forges, and is copied with bronze.

<div class="cards cards-small">
<figure class="card card-small">
  <figcaption>Upgrade</figcaption>
  <div class="flow" aria-hidden="true">
    {% include slot.html ids="duralumin_upgrade_smithing_template" %}<span class="arrow">+</span>{% include slot.html ids="duralumin_ingot" %}<span class="arrow">&rarr;</span>{% include slot.html ids="duralumin_pickaxe,duralumin_chestplate,duralumin_sword,duralumin_boots" %}
  </div>
  <p class="card-text">1 template + 1 iron piece + 1 duralumin ingot</p>
</figure>
<figure class="card card-small">
  <figcaption>Copying the template</figcaption>
  <div class="flow" aria-hidden="true">
    {% include slot.html ids="bronze_ingot" n=7 %}<span class="arrow">+</span>{% include slot.html ids="duralumin_upgrade_smithing_template" %}<span class="arrow">+</span>{% include slot.html ids="smooth_stone" %}<span class="arrow">&rarr;</span>{% include slot.html ids="duralumin_upgrade_smithing_template" n=2 %}
  </div>
  <p class="card-text">At a crafting table: 7 bronze ingots + 1 template + 1 smooth stone</p>
</figure>
</div>

## The blocks {#blocks}

At a crafting table: **nine ingots** (or **nine raw items**) fill the grid and make a block. The other way round, **a single block** in the grid gives its nine items back.

<div class="cards">
{% for b in recipes.blocks %}{% include block.html b=b %}{% endfor %}
</div>

## Repairing

At an anvil, with an ingot of the alloy. Tools and armor can also be repaired by combining them with each other.
