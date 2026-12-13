---
layout: default
title: Home
permalink: /en/v0.5.0/
alt: /v0.5.0/
lang: en
version: v0.5.0
key: home
---

# Age of Alloys

**The best of every metal.** Age of Alloys is a Minecraft mod (Forge 1.20.1) that adds **alloys**, and with them new tools, weapons and armor. You find the metals in the world, mix them in a **foundry**, and forge **bronze**, **duralumin** and **steel**, each with its own [character]({{ '/en/v0.5.0/alloys/' | relative_url }}).

> **State of the mod:** testing pre-release (v0.5.0). Everything can be played in survival, with a guide in the game (the advancements) and a recipe book for the foundry, but expect rough edges. Compatibility with other mods comes later.

## The three alloys

<div class="alloy-cards">
{% include alloy-card.html alloy="bronze" %}
{% include alloy-card.html alloy="duralumin" %}
{% include alloy-card.html alloy="steel" %}
</div>

The [Alloys]({{ '/en/v0.5.0/alloys/' | relative_url }}) page presents them side by side, with their recipes and their character.

{% if site.data.news[page.version] %}
## What's new in {{ page.version }}

{% include news.html version=page.version %}
{% endif %}
All versions: [the history]({{ '/en/history/' | relative_url }}).

## Installation

You need Minecraft **1.20.1** and **Forge 47.x** (Java 17).

1. Install Forge for Minecraft 1.20.1.
2. Download the file `ageofalloys-<version>.jar` from the [releases](https://github.com/KerdanetYvan/age-of-alloys/releases) page.
3. Put it in the `mods` folder of the game.

Then head to [How to play]({{ '/en/v0.5.0/how-to-play/' | relative_url }}).

## The wiki map

| Page | Content |
|---|---|
| [How to play]({{ '/en/v0.5.0/how-to-play/' | relative_url }}) | The first steps in survival, step by step, with the guide in the game |
| [Ores]({{ '/en/v0.5.0/ores/' | relative_url }}) | Where to find tin, aluminum, magnesium and manganese |
| [Alloys]({{ '/en/v0.5.0/alloys/' | relative_url }}) | Bronze, duralumin and steel side by side, with their sheets |
| [Foundry]({{ '/en/v0.5.0/foundry/' | relative_url }}) | How it works, its recipe book and the heat of the fuel |
| [Items]({{ '/en/v0.5.0/items/' | relative_url }}) | Every item and its numbers, the blocks, the traits |
| [Recipes]({{ '/en/v0.5.0/recipes/' | relative_url }}) | Every recipe: foundry, alloys, purified coal, blocks, tools, weapons, armor |
| [History]({{ '/en/history/' | relative_url }}) | The news of every version |

The code is on [GitHub](https://github.com/KerdanetYvan/age-of-alloys), and the mod has its page on [CurseForge](https://www.curseforge.com/minecraft/mc-mods/age-of-alloys). Some textures are derived from Minecraft's (property of Mojang/Microsoft).
