package fr.kerdanetyvan.ageofalloys.datagen;

import fr.kerdanetyvan.ageofalloys.AgeOfAlloys;
import fr.kerdanetyvan.ageofalloys.registry.ModItems;
import fr.kerdanetyvan.ageofalloys.registry.ModLootModifiers.AddItemModifier;
import net.minecraft.data.PackOutput;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.world.level.storage.loot.predicates.LootItemCondition;
import net.minecraft.world.level.storage.loot.predicates.LootItemRandomChanceCondition;
import net.minecraftforge.common.data.GlobalLootModifierProvider;
import net.minecraftforge.common.loot.LootTableIdCondition;

/**
 * Puts the duralumin smithing template in the vanilla chests: shipwrecks and the village forges (the weaponsmith,
 * the toolsmith and the armorer). Forge-specific, so it lives in the datagen package.
 */
public class ModGlobalLootModifierProvider extends GlobalLootModifierProvider {
    public ModGlobalLootModifierProvider(PackOutput output) {
        super(output, AgeOfAlloys.MOD_ID);
    }

    @Override
    protected void start() {
        // The chances are provisional: they are tuned by playing.
        templateIn("shipwreck_treasure", "chests/shipwreck_treasure", 0.3F);
        templateIn("shipwreck_supply", "chests/shipwreck_supply", 0.1F);
        templateIn("village_weaponsmith", "chests/village/village_weaponsmith", 0.2F);
        templateIn("village_toolsmith", "chests/village/village_toolsmith", 0.2F);
        templateIn("village_armorer", "chests/village/village_armorer", 0.2F);
    }

    /** Adds the template to one vanilla chest, with a chance. */
    private void templateIn(String name, String table, float chance) {
        add("duralumin_template_in_" + name, new AddItemModifier(new LootItemCondition[] {
                LootTableIdCondition.builder(ResourceLocation.fromNamespaceAndPath("minecraft", table)).build(),
                LootItemRandomChanceCondition.randomChance(chance).build()
        }, ModItems.DURALUMIN_UPGRADE_TEMPLATE.get()));
    }
}
