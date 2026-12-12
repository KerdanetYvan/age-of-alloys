package fr.kerdanetyvan.ageofalloys.client;

import fr.kerdanetyvan.ageofalloys.recipe.AlloyIngredient;
import fr.kerdanetyvan.ageofalloys.recipe.AlloyingRecipe;
import java.util.List;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.gui.screens.recipebook.GhostRecipe;
import net.minecraft.client.gui.screens.recipebook.RecipeBookComponent;
import net.minecraft.network.chat.Component;
import net.minecraft.world.inventory.Slot;
import net.minecraft.world.item.crafting.Ingredient;
import net.minecraft.world.item.crafting.Recipe;
import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;

/**
 * The recipe book of the alloy foundry. Minecraft's component draws the panel (tabs, search, grid of
 * recipes); this one only says what is specific to the foundry. A click on a recipe the player can make
 * puts its ingredients in the inputs (the server does it). One the player cannot make yet shows a ghost
 * of the recipe instead: the ingredients in the inputs, with their quantities, and the result in the output.
 */
public class AlloyFoundryRecipeBookComponent extends RecipeBookComponent {
    private static final Component FILTER_NAME = Component.translatable("gui.ageofalloys.recipe_book.meltable");

    @Override
    protected void initFilterButtonTextures() {
        // The same filter button as the furnace's.
        filterButton.initTextureValues(152, 182, 28, 18, RECIPE_BOOK_LOCATION);
    }

    @Override
    protected @NotNull Component getRecipeFilterName() {
        return FILTER_NAME;
    }

    @Override
    public void slotClicked(@Nullable Slot slot) {
        super.slotClicked(slot);
        if (slot != null && slot.index < menu.getSize()) {
            ghostRecipe.clear();
        }
    }

    /**
     * The ghost of a recipe: its result in the output slot, then one ghost per ingredient in the input
     * slots, in order. A tag with several items cycles through them, as the game does for its own tags.
     * Nothing is placed: it is only a preview, which the server asks for when it cannot place the recipe.
     */
    @Override
    public void setupGhostRecipe(@NotNull Recipe<?> recipe, @NotNull List<Slot> slots) {
        ghostRecipe.clear();
        if (!(recipe instanceof AlloyingRecipe alloying)) {
            return;
        }
        ghostRecipe.setRecipe(recipe);
        // The result comes first: the game draws the count of the first ghost, and no other.
        Slot output = slots.get(menu.getResultSlotIndex());
        ghostRecipe.addIngredient(Ingredient.of(alloying.result()), output.x, output.y);

        List<AlloyIngredient> ingredients = alloying.alloyIngredients();
        for (int i = 0; i < ingredients.size() && i < AlloyingRecipe.INPUT_SLOTS; i++) {
            Slot input = slots.get(i);
            ghostRecipe.addIngredient(Ingredient.of(ingredients.get(i).tag()), input.x, input.y);
        }
    }

    /**
     * Draws the ghost, then the quantity of each ingredient in the corner of its slot, like the count of a
     * stack. The game only draws the count of the result, but our ingredients are tags with quantities.
     */
    @Override
    public void renderGhostRecipe(@NotNull GuiGraphics graphics, int left, int top, boolean smallResult,
                                  float partialTick) {
        super.renderGhostRecipe(graphics, left, top, smallResult, partialTick);
        if (!(ghostRecipe.getRecipe() instanceof AlloyingRecipe alloying)) {
            return;
        }
        List<AlloyIngredient> ingredients = alloying.alloyIngredients();
        Font font = Minecraft.getInstance().font;
        // Ghost 0 is the result; ghost i is ingredient i - 1.
        for (int i = 1; i < ghostRecipe.size() && i - 1 < ingredients.size(); i++) {
            int count = ingredients.get(i - 1).count();
            if (count <= 1) {
                continue;
            }
            GhostRecipe.GhostIngredient ghost = ghostRecipe.get(i);
            String text = String.valueOf(count);
            graphics.pose().pushPose();
            // In front of the ghost and of its overlay, at the same place as the count of a stack.
            graphics.pose().translate(0.0F, 0.0F, 200.0F);
            graphics.drawString(font, text, left + ghost.getX() + 17 - font.width(text), top + ghost.getY() + 9,
                    0xFFFFFF, true);
            graphics.pose().popPose();
        }
    }
}
