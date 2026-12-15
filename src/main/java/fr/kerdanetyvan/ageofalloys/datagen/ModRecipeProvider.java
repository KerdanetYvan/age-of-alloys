package fr.kerdanetyvan.ageofalloys.datagen;

import fr.kerdanetyvan.ageofalloys.AgeOfAlloys;
import fr.kerdanetyvan.ageofalloys.content.Metal;
import fr.kerdanetyvan.ageofalloys.content.ToolType;
import fr.kerdanetyvan.ageofalloys.registry.ModItems;
import fr.kerdanetyvan.ageofalloys.registry.ModBlocks;
import fr.kerdanetyvan.ageofalloys.registry.ModTags;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;
import net.minecraft.data.PackOutput;
import net.minecraft.data.recipes.FinishedRecipe;
import net.minecraft.data.recipes.RecipeCategory;
import net.minecraft.data.recipes.RecipeProvider;
import net.minecraft.data.recipes.ShapedRecipeBuilder;
import net.minecraft.data.recipes.ShapelessRecipeBuilder;
import net.minecraft.data.recipes.SmithingTransformRecipeBuilder;
import net.minecraft.data.recipes.SimpleCookingRecipeBuilder;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.ArmorItem;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.Items;
import net.minecraft.world.item.SwordItem;
import net.minecraft.world.item.crafting.AbstractCookingRecipe;
import net.minecraft.world.item.crafting.Ingredient;
import net.minecraft.world.item.crafting.RecipeSerializer;
import net.minecraft.world.level.ItemLike;
import net.minecraftforge.common.Tags;
import net.minecraftforge.registries.ForgeRegistries;

/** Generates the recipes of the mod. Forge-specific, so it lives in the datagen package. */
public class ModRecipeProvider extends RecipeProvider {
    public ModRecipeProvider(PackOutput output) {
        super(output);
    }

    @Override
    protected void buildRecipes(Consumer<FinishedRecipe> writer) {
        // X is an ingot of the alloy, S is a stick: the same shapes as the vanilla tools.
        // The duralumin is the exception: its tools and armor are made at a smithing table (see below).
        for (Metal metal : Metal.values()) {
            if (metal.kind() != Metal.Kind.ALLOY || metal == Metal.DURALUMIN) {
                continue;
            }
            tool(writer, metal, ToolType.PICKAXE, RecipeCategory.TOOLS, "XXX", " S ", " S ");
            tool(writer, metal, ToolType.AXE, RecipeCategory.TOOLS, "XX", "XS", " S");
            tool(writer, metal, ToolType.SHOVEL, RecipeCategory.TOOLS, "X", "S", "S");
            tool(writer, metal, ToolType.HOE, RecipeCategory.TOOLS, "XX", " S", " S");
            tool(writer, metal, ToolType.SWORD, RecipeCategory.COMBAT, "X", "X", "S");

        }

        AlloyingRecipeBuilder.alloying(ModItems.BRONZE_INGOT.get(), 4)
            .ingredient(ModTags.ingot(Metal.TIN), 1)
            .ingredient(Tags.Items.INGOTS_COPPER, 3)
            .heat(1)
            .time(200)
            .save(writer);

        // The four components are all required. The heat level asks for coal or better (1,600 ticks and more).
        AlloyingRecipeBuilder.alloying(ModItems.DURALUMIN_INGOT.get(), 8)
                .ingredient(ModTags.ingot(Metal.ALUMINUM), 5)
                .ingredient(Tags.Items.INGOTS_COPPER, 1)
                .ingredient(ModTags.ingot(Metal.MAGNESIUM), 1)
                .ingredient(ModTags.ingot(Metal.MANGANESE), 1)
                .heat(2)
                .time(200)
                .save(writer);

        // The purified coal is the carbon of the steel: four iron ingots and one purified coal make one ingot.
        // The heat level asks for a coal block, a lava bucket or better.
        AlloyingRecipeBuilder.alloying(ModItems.STEEL_INGOT.get(), 1)
                .ingredient(Tags.Items.INGOTS_IRON, 4)
                .ingredient(ModTags.PURIFIED_COAL, 1)
                .heat(3)
                .time(200)
                .save(writer);

        // The shapes of the vanilla armor, with the ingot of the alloy (X is an ingot).
        for (Metal metal : Metal.values()) {
            if (metal.kind() != Metal.Kind.ALLOY || metal == Metal.DURALUMIN) {
                continue;
            }
            armor(writer, metal, ArmorItem.Type.HELMET, "XXX", "X X");
            armor(writer, metal, ArmorItem.Type.CHESTPLATE, "X X", "XXX", "XXX");
            armor(writer, metal, ArmorItem.Type.LEGGINGS, "XXX", "X X", "X X");
            armor(writer, metal, ArmorItem.Type.BOOTS, "X X", "X X");
        }

        // The tinfoil hat armor: the same shapes, with aluminum ingots (it is not an alloy, so it has no Metal).
        for (ArmorItem.Type type : ArmorItem.Type.values()) {
            String[] rows = switch (type) {
                case HELMET -> new String[] {"XXX", "X X"};
                case CHESTPLATE -> new String[] {"X X", "XXX", "XXX"};
                case LEGGINGS -> new String[] {"XXX", "X X", "X X"};
                case BOOTS -> new String[] {"X X", "X X"};
            };
            armor(writer, "tinfoil_" + type.getName(), Metal.ALUMINUM, rows);
        }

        // The duralumin is an upgrade of vanilla iron, like the netherite is one of the diamond: a smithing table
        // turns an iron piece into the duralumin one, with the template and a duralumin ingot. Enchantments stay.
        for (Map.Entry<Item, Item> piece : duraluminUpgrades().entrySet()) {
            Item result = piece.getValue();
            SmithingTransformRecipeBuilder.smithing(Ingredient.of(ModItems.DURALUMIN_UPGRADE_TEMPLATE.get()),
                            Ingredient.of(piece.getKey()), Ingredient.of(ModTags.ingot(Metal.DURALUMIN)),
                            result instanceof ArmorItem || result instanceof SwordItem
                                    ? RecipeCategory.COMBAT : RecipeCategory.TOOLS, result)
                    .unlocks("has_duralumin_ingot", has(ModTags.ingot(Metal.DURALUMIN)))
                    .save(writer, ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID, getItemName(result)
                            + "_smithing"));
        }

        // The template is copied like the netherite one: seven bronze ingots (instead of diamonds) and a smooth
        // stone (instead of netherrack) around a template make two.
        ShapedRecipeBuilder.shaped(RecipeCategory.MISC, ModItems.DURALUMIN_UPGRADE_TEMPLATE.get(), 2)
                .pattern("#T#")
                .pattern("#S#")
                .pattern("###")
                .define('#', ModTags.ingot(Metal.BRONZE))
                .define('T', ModItems.DURALUMIN_UPGRADE_TEMPLATE.get())
                .define('S', Items.SMOOTH_STONE)
                .unlockedBy("has_duralumin_upgrade_template", has(ModItems.DURALUMIN_UPGRADE_TEMPLATE.get()))
                .save(writer);

        // The foundry looks like a crucible: walls of stone bricks, a bucket on top and a smooth stone base.
        ShapedRecipeBuilder.shaped(RecipeCategory.MISC, ModItems.ALLOY_FOUNDRY.get())
                .pattern("XSX")
                .pattern("X X")
                .pattern("PPP")
                .define('X', Items.STONE_BRICKS)
                .define('S', Items.BUCKET)
                .define('P', Items.SMOOTH_STONE)
                .unlockedBy("has_stone_bricks", has(Items.STONE_BRICKS))
                .unlockedBy("has_bucket", has(Items.BUCKET))
                .unlockedBy("has_smooth_stone", has(Items.SMOOTH_STONE))
                .save(writer);

        // The high foundry has the shape of the foundry, built of what the Nether gives: nether bricks and blackstone.
        // It reaches heat 3, which steel needs. No alloy in the recipe: nobody is forced through duralumin.
        ShapedRecipeBuilder.shaped(RecipeCategory.MISC, ModItems.HIGH_ALLOY_FOUNDRY.get())
                .pattern("XSX")
                .pattern("X X")
                .pattern("PPP")
                .define('X', Items.NETHER_BRICKS)
                .define('S', Items.BUCKET)
                .define('P', Items.BLACKSTONE)
                .unlockedBy("has_nether_bricks", has(Items.NETHER_BRICKS))
                .unlockedBy("has_blackstone", has(Items.BLACKSTONE))
                .save(writer);

        // The raw item and both ores of each raw metal melt into its ingot, in a furnace and in a blast furnace.
        for (Metal metal : Metal.values()) {
            if (metal.kind() != Metal.Kind.RAW) {
                continue;
            }
            List<ItemLike> sources = List.of(ModItems.rawOf(metal).get(), ModBlocks.oreOf(metal).get(),
                    ModBlocks.deepslateOreOf(metal).get());
            Item ingot = ModItems.ingotOf(metal).get();
            smelting(writer, sources, RecipeCategory.MISC, ingot, 0.7F, 200, metal.ingotName());
            blasting(writer, sources, RecipeCategory.MISC, ingot, 0.7F, 100, metal.ingotName());
        }

        // Coal is cooked for a long time into purified coal. Charcoal does not work: it is already half cooked wood.
        List<ItemLike> coal = List.of(Items.COAL);
        smelting(writer, coal, RecipeCategory.MISC, ModItems.PURIFIED_COAL.get(), 0.1F, 400, "purified_coal");
        blasting(writer, coal, RecipeCategory.MISC, ModItems.PURIFIED_COAL.get(), 0.1F, 200, "purified_coal");

        // Nine ingots make a block and a block makes nine ingots; the same for the raw items.
        for (Metal metal : Metal.values()) {
            storage(writer, ModItems.ingotOf(metal).get(), ModItems.metalBlockItemOf(metal).get());
            if (metal.kind() == Metal.Kind.RAW) {
                storage(writer, ModItems.rawOf(metal).get(), ModItems.rawBlockItemOf(metal).get());
            }
        }
    }

    /**
     * Melts each ingredient into the result in a furnace. Minecraft's own {@code oreSmelting} saves the recipes
     * in the "minecraft" namespace, so this one saves them under the id of the mod instead.
     */
    private static void smelting(Consumer<FinishedRecipe> writer, List<ItemLike> ingredients, RecipeCategory category,
            ItemLike result, float experience, int time, String group) {
        cooking(writer, RecipeSerializer.SMELTING_RECIPE, "smelting", ingredients, category, result, experience, time,
                group);
    }

    /** The same in a blast furnace, which is twice as fast. */
    private static void blasting(Consumer<FinishedRecipe> writer, List<ItemLike> ingredients, RecipeCategory category,
            ItemLike result, float experience, int time, String group) {
        cooking(writer, RecipeSerializer.BLASTING_RECIPE, "blasting", ingredients, category, result, experience, time,
                group);
    }

    private static void cooking(Consumer<FinishedRecipe> writer, RecipeSerializer<? extends AbstractCookingRecipe> type,
            String how, List<ItemLike> ingredients, RecipeCategory category, ItemLike result, float experience,
            int time, String group) {
        for (ItemLike ingredient : ingredients) {
            SimpleCookingRecipeBuilder.generic(Ingredient.of(ingredient), category, result, experience, time, type)
                    .group(group)
                    .unlockedBy(getHasName(ingredient), has(ingredient))
                    .save(writer, ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID,
                            getItemName(result) + "_from_" + how + "_" + getItemName(ingredient)));
        }
    }

    /** Nine of an item make a block (shaped), and the block makes nine of the item (shapeless). */
    private static void storage(Consumer<FinishedRecipe> writer, ItemLike unpacked, ItemLike packed) {
        ShapedRecipeBuilder.shaped(RecipeCategory.BUILDING_BLOCKS, packed)
                .define('#', unpacked)
                .pattern("###")
                .pattern("###")
                .pattern("###")
                .unlockedBy(getHasName(unpacked), has(unpacked))
                .save(writer, ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID, getItemName(packed)));
        ShapelessRecipeBuilder.shapeless(RecipeCategory.MISC, unpacked, 9)
                .requires(packed)
                .unlockedBy(getHasName(packed), has(packed))
                .save(writer, ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID,
                        getItemName(unpacked) + "_from_" + getItemName(packed)));
    }

    private static void tool(Consumer<FinishedRecipe> writer, Metal metal, ToolType type, RecipeCategory category,
            String... rows) {
        TagKey<Item> ingot = ModTags.ingot(metal);
        ShapedRecipeBuilder recipe = ShapedRecipeBuilder.shaped(category, itemOf(metal, type));
        for (String row : rows) {
            recipe.pattern(row);
        }
        recipe.define('X', ingot)
                .define('S', Items.STICK)
                .unlockedBy("has_" + metal.ingotName(), has(ingot))
                .save(writer);
    }

    private static void armor(Consumer<FinishedRecipe> writer, Metal metal, ArmorItem.Type type, String... rows) {
        armor(writer, metal.armorName(type), metal, rows);
    }

    /** A piece of armor by its name, made from the ingots of a metal. */
    private static void armor(Consumer<FinishedRecipe> writer, String pieceName, Metal metal, String... rows) {
        TagKey<Item> ingot = ModTags.ingot(metal);
        ShapedRecipeBuilder recipe = ShapedRecipeBuilder.shaped(RecipeCategory.COMBAT, itemNamed(pieceName));
        for (String row : rows) {
            recipe.pattern(row);
        }
        recipe.define('X', ingot)
                .unlockedBy("has_" + metal.ingotName(), has(ingot))
                .save(writer);
    }

    /** The vanilla iron piece that each duralumin tool and armor piece is made from. */
    private static Map<Item, Item> duraluminUpgrades() {
        Map<Item, Item> pieces = new LinkedHashMap<>();
        pieces.put(Items.IRON_HELMET, ModItems.DURALUMIN_HELMET.get());
        pieces.put(Items.IRON_CHESTPLATE, ModItems.DURALUMIN_CHESTPLATE.get());
        pieces.put(Items.IRON_LEGGINGS, ModItems.DURALUMIN_LEGGINGS.get());
        pieces.put(Items.IRON_BOOTS, ModItems.DURALUMIN_BOOTS.get());
        pieces.put(Items.IRON_PICKAXE, ModItems.DURALUMIN_PICKAXE.get());
        pieces.put(Items.IRON_AXE, ModItems.DURALUMIN_AXE.get());
        pieces.put(Items.IRON_SHOVEL, ModItems.DURALUMIN_SHOVEL.get());
        pieces.put(Items.IRON_HOE, ModItems.DURALUMIN_HOE.get());
        pieces.put(Items.IRON_SWORD, ModItems.DURALUMIN_SWORD.get());
        return pieces;
    }

    /** Finds an item of the mod by its registered name, and fails loudly if it does not exist. */
    private static Item itemNamed(String name) {
        ResourceLocation id = ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID, name);
        Item item = ForgeRegistries.ITEMS.getValue(id);
        if (item == null || item == Items.AIR) {
            throw new IllegalStateException("No item is registered as " + id);
        }
        return item;
    }

    /** Finds a tool by its registered name, and fails loudly if it does not exist. */
    private static Item itemOf(Metal metal, ToolType type) {
        ResourceLocation id = ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID, metal.toolName(type));
        Item item = ForgeRegistries.ITEMS.getValue(id);
        if (item == null || item == Items.AIR) {
            throw new IllegalStateException("No item is registered as " + id);
        }
        return item;
    }
}
