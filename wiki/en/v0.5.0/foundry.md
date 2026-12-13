---
layout: default
title: Foundry
permalink: /en/v0.5.0/foundry/
alt: /v0.5.0/fonderie/
lang: en
version: v0.5.0
key: foundry
---

# The alloy foundry

The foundry is the block that **melts several ingots into one alloy**. You put the ingredients and a fuel in it; the more advanced the alloy, the hotter the fuel must be. Its crafting recipe and the alloy recipes are in [the recipes]({{ '/en/v0.5.0/recipes/' | relative_url }}); the alloys themselves are presented on [the Alloys page]({{ '/en/v0.5.0/alloys/' | relative_url }}).

## Two foundries {#two-foundries}

There are two blocks, used the same way (same screen, same recipe book) but not reaching the same heat.

| | {% include icon.html id="alloy_foundry" s=2 %} Foundry | {% include icon.html id="high_alloy_foundry" s=2 %} High foundry |
|---|---|---|
| Recipe | stone bricks, bucket, smooth stone | nether bricks, bucket, blackstone |
| Maximum heat | 2: bronze and duralumin | 3: steel too |
| Flame when lit | orange | blue |
| Very hot fuel | counts as heat 2 and lasts longer | normal durations (see below) |

You do not need duralumin to build the high foundry: you have to fetch its bricks in the Nether. The foundry is enough for bronze and duralumin; its very hot fuels last longer there (see below).

## How to use it

- It is placed facing the player and mined with a pickaxe (stone or better); it drops its contents when broken.
- A right click opens its screen: **4 input slots**, **1 fuel slot** (it only accepts what burns) and **1 output slot** (nothing can be put in it).
- Shift + click moves items quickly. Hoppers can fill and empty it, from the top, the sides and the bottom.
- It only burns fuel when it has something to melt. It lights up and gives off light (level 13). The arrow shows the progress of the melting, the flame what is left of the fuel.
- **It only melts what the recipe asks for.** An item that is not part of the recipe, put in the inputs, blocks the melting until it is removed: iron ore put with the tin and the copper stops the bronze.

## The recipe book {#the-recipe-book}

A button on the left of the screen, under the inputs, opens the **recipe book** next to the window, like the furnace one.

- It shows the **unlocked** recipes. A recipe unlocks as soon as you hold one of its ingredients: a copper or tin ingot for bronze, for example.
- Hovering a recipe shows its ingredients with their quantities, the **heat** it needs and the **melting time**.
- It also **sets up the melting**: clicking a recipe you can make puts its ingredients in the inputs (shift + click: as many times as possible). If you cannot make it yet, the click shows a see-through preview of it in the slots, with the quantities.

## Heat {#heat}

Each recipe asks for a **heat level**. A hotter fuel also suits the cooler recipes. The heat shows on the flame of the foundry: orange, red-orange or blue depending on the level.

| Level | You need | Examples |
|---|---|---|
| 1 | any fuel | {% include icon.html id="stick" s=2 %} planks, sticks, logs... |
| 2 | a fuel that burns for at least **1,600 ticks** | {% include icon.html id="coal" s=2 %} {% include icon.html id="charcoal" s=2 %} {% include icon.html id="blaze_rod" s=2 %} coal, charcoal, blaze rod |
| 3 | a fuel that burns for at least **10,000 ticks** | {% include icon.html id="coal_block" s=2 %} {% include icon.html id="lava_bucket" s=2 %} coal block, lava bucket |

A fuel that is too cool for the recipe **is not consumed**. A lava bucket leaves an empty bucket.

The **foundry** stops at heat 2: a level 3 fuel counts as level 2 there (its flame too). Level 3, the one of steel, only works in the **high foundry**.

One exception: {% include icon.html id="purified_coal" s=2 %} **purified coal** burns at level 3, but for **only 2 seconds** (the same in a furnace): using it as a fuel is a waste, better keep it for steel.

### Three burn durations

In the foundry, a fuel does not burn as long as in a furnace: it has a **fast** (5 seconds), **moderate** (20 seconds) or **long** (80 seconds) duration, whatever its heat. A melting takes 10 seconds (200 ticks), so a fast fuel makes half a melting, a moderate one 2 meltings, a long one 8.

| Duration | Fuels | Meltings |
|---|---|---:|
| Fast (100 ticks) | {% include icon.html id="coal" s=2 %} {% include icon.html id="charcoal" s=2 %} coal, charcoal (heat 2); {% include icon.html id="stick" s=2 %} sticks, dried kelp | half a melting |
| Moderate (400 ticks) | {% include icon.html id="blaze_rod" s=2 %} blaze rod (heat 2); {% include icon.html id="coal_block" s=2 %} coal block (heat 3); wooden doors, signs, slabs | 2 |
| Long (1,600 ticks) | {% include icon.html id="lava_bucket" s=2 %} lava bucket (heat 3); dried kelp block (heat 2); planks, logs and boats (heat 1) | 8 |

This table applies to the high foundry, and to the foundry except for heat 3 fuels (see below).

### In the foundry, very hot fuels last longer

The foundry does not benefit from heat 3, so its level 3 fuels burn longer: the {% include icon.html id="coal_block" s=2 %} **coal block** 2,400 ticks (2 minutes, 12 meltings) and the {% include icon.html id="lava_bucket" s=2 %} **lava bucket** 4,800 ticks (4 minutes, 24 meltings). Purified coal does not change: 2 seconds in both foundries.

Fuels from other mods follow the burn time of their item: over 300 ticks, long; 150 to 299, moderate; less, fast (moderate for a heat 2 or 3 fuel).
