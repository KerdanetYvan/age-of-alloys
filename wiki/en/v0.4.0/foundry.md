---
layout: default
title: Foundry
permalink: /en/v0.4.0/foundry/
alt: /v0.4.0/fonderie/
lang: en
version: v0.4.0
key: foundry
---

# The alloy foundry

The foundry is the block that **melts several ingots into one alloy**. You put the ingredients and a fuel in it; the more advanced the alloy, the hotter the fuel must be. Its crafting recipe and the alloy recipes are in [the recipes]({{ '/en/v0.4.0/recipes/' | relative_url }}); the alloys themselves are presented on [the Alloys page]({{ '/en/v0.4.0/alloys/' | relative_url }}).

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

One exception: {% include icon.html id="purified_coal" s=2 %} **purified coal** burns at level 3, but for **only 2 seconds** (the same in a furnace): using it as a fuel is a waste, better keep it for steel.

### Three burn durations

In the foundry, a fuel does not burn as long as in a furnace: it has a **fast** (5 seconds), **moderate** (20 seconds) or **long** (80 seconds) duration, whatever its heat. A melting takes 10 seconds (200 ticks), so a fast fuel makes half a melting, a moderate one 2 meltings, a long one 8.

| Duration | Fuels | Meltings |
|---|---|---:|
| Fast (100 ticks) | {% include icon.html id="coal" s=2 %} {% include icon.html id="charcoal" s=2 %} coal, charcoal (heat 2); {% include icon.html id="coal_block" s=2 %} coal block (heat 3); {% include icon.html id="stick" s=2 %} sticks, dried kelp | half a melting |
| Moderate (400 ticks) | {% include icon.html id="blaze_rod" s=2 %} blaze rod (heat 2); wooden doors, signs, slabs | 2 |
| Long (1,600 ticks) | {% include icon.html id="lava_bucket" s=2 %} lava bucket (heat 3); dried kelp block (heat 2); planks, logs and boats (heat 1) | 8 |

Fuels from other mods follow the burn time of their item: over 300 ticks, long; 150 to 299, moderate; less, fast (moderate for a heat 2 or 3 fuel).
