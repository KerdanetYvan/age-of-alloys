package fr.kerdanetyvan.ageofalloys.menu;

import fr.kerdanetyvan.ageofalloys.recipe.AlloyIngredient;
import fr.kerdanetyvan.ageofalloys.recipe.AlloyingRecipe;
import java.util.List;
import net.minecraft.world.Container;
import net.minecraft.world.entity.player.Inventory;
import net.minecraft.world.item.ItemStack;

/**
 * Puts the ingredients of a recipe into the four inputs of the foundry when the player clicks it in the
 * recipe book. It runs on the server, which alone may move items. The vanilla placement cannot be used:
 * it puts one item per slot of a grid, while our ingredients are tags with quantities.
 *
 * <p>Everything or nothing: when a step fails (not enough items, no room), the bag and the inputs are put
 * back as they were, so that no item is lost or duplicated.
 */
public final class AlloyFoundryPlacement {
    private static final int INPUT_SLOTS = AlloyingRecipe.INPUT_SLOTS;
    /** The most of one ingredient a click puts in the foundry: a full stack of 64. */
    private static final int MAX_PER_INGREDIENT = 64;

    private AlloyFoundryPlacement() {
    }

    /**
     * Fills the inputs for one batch of the recipe, or for as many batches as the player can make when
     * {@code placeAll} is set. What was in the inputs goes back to the bag first.
     *
     * @return whether the recipe was placed; false leaves the bag and the inputs untouched
     */
    public static boolean place(AlloyingRecipe recipe, boolean placeAll, Inventory inventory, Container inputs) {
        List<AlloyIngredient> ingredients = recipe.alloyIngredients();
        if (ingredients.isEmpty() || ingredients.size() > INPUT_SLOTS) {
            return false;
        }

        // How many batches: what the player has (the bag and the inputs), for the scarcest ingredient.
        int batches = placeAll ? Integer.MAX_VALUE : 1;
        for (AlloyIngredient ingredient : ingredients) {
            int possible = owned(ingredient, inventory, inputs) / ingredient.count();
            batches = Math.min(batches, Math.min(possible, MAX_PER_INGREDIENT / ingredient.count()));
        }
        if (batches < 1) {
            return false;
        }

        ItemStack[] bagBefore = new ItemStack[inventory.items.size()];
        for (int i = 0; i < bagBefore.length; i++) {
            bagBefore[i] = inventory.items.get(i).copy();
        }
        ItemStack[] inputsBefore = new ItemStack[INPUT_SLOTS];
        for (int slot = 0; slot < INPUT_SLOTS; slot++) {
            inputsBefore[slot] = inputs.getItem(slot).copy();
        }

        if (emptyInputsIntoBag(inventory, inputs) && fillInputs(ingredients, batches, inventory, inputs)) {
            inventory.setChanged();
            return true;
        }
        restore(bagBefore, inputsBefore, inventory, inputs);
        return false;
    }

    /** How many items of an ingredient the player has, in the bag and in the inputs. */
    private static int owned(AlloyIngredient ingredient, Inventory inventory, Container inputs) {
        int total = 0;
        for (ItemStack stack : inventory.items) {
            if (ingredient.accepts(stack)) {
                total += stack.getCount();
            }
        }
        for (int slot = 0; slot < INPUT_SLOTS; slot++) {
            ItemStack stack = inputs.getItem(slot);
            if (ingredient.accepts(stack)) {
                total += stack.getCount();
            }
        }
        return total;
    }

    /** Moves what is in the inputs back to the bag. False if the bag has no room for all of it. */
    private static boolean emptyInputsIntoBag(Inventory inventory, Container inputs) {
        for (int slot = 0; slot < INPUT_SLOTS; slot++) {
            ItemStack stack = inputs.getItem(slot);
            if (stack.isEmpty()) {
                continue;
            }
            ItemStack moving = stack.copy();
            inputs.setItem(slot, ItemStack.EMPTY);
            inventory.add(moving);
            if (!moving.isEmpty()) {
                return false;
            }
        }
        return true;
    }

    /** Takes the items of each ingredient from the bag and puts them in the inputs. False if it cannot. */
    private static boolean fillInputs(List<AlloyIngredient> ingredients, int batches, Inventory inventory,
                                      Container inputs) {
        for (AlloyIngredient ingredient : ingredients) {
            int needed = ingredient.count() * batches;
            for (int i = 0; i < inventory.items.size() && needed > 0; i++) {
                ItemStack bagStack = inventory.items.get(i);
                if (bagStack.isEmpty() || !ingredient.accepts(bagStack)) {
                    continue;
                }
                int moved = insert(inputs, bagStack, Math.min(needed, bagStack.getCount()));
                if (moved == 0) {
                    return false;
                }
                bagStack.shrink(moved);
                needed -= moved;
            }
            if (needed > 0) {
                return false;
            }
        }
        return true;
    }

    /** Puts up to {@code amount} items like {@code source} in the inputs, and returns how many fit. */
    private static int insert(Container inputs, ItemStack source, int amount) {
        int remaining = amount;
        // First the stacks of the same item that still have room, then the empty slots.
        for (int slot = 0; slot < INPUT_SLOTS && remaining > 0; slot++) {
            ItemStack stack = inputs.getItem(slot);
            if (!stack.isEmpty() && ItemStack.isSameItemSameTags(stack, source)
                    && stack.getCount() < stack.getMaxStackSize()) {
                int added = Math.min(remaining, stack.getMaxStackSize() - stack.getCount());
                inputs.setItem(slot, source.copyWithCount(stack.getCount() + added));
                remaining -= added;
            }
        }
        for (int slot = 0; slot < INPUT_SLOTS && remaining > 0; slot++) {
            if (inputs.getItem(slot).isEmpty()) {
                int added = Math.min(remaining, source.getMaxStackSize());
                inputs.setItem(slot, source.copyWithCount(added));
                remaining -= added;
            }
        }
        return amount - remaining;
    }

    /** Puts the bag and the inputs back as they were before the placement. */
    private static void restore(ItemStack[] bagBefore, ItemStack[] inputsBefore, Inventory inventory,
                                Container inputs) {
        for (int i = 0; i < bagBefore.length; i++) {
            inventory.items.set(i, bagBefore[i]);
        }
        for (int slot = 0; slot < INPUT_SLOTS; slot++) {
            inputs.setItem(slot, inputsBefore[slot]);
        }
    }
}
