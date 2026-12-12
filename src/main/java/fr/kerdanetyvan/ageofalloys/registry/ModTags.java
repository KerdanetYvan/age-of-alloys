package fr.kerdanetyvan.ageofalloys.registry;

import fr.kerdanetyvan.ageofalloys.AgeOfAlloys;
import fr.kerdanetyvan.ageofalloys.content.Metal;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.Item;
import net.minecraft.world.level.block.Block;

/** Names of the shared item tags of the mod. The shared namespace is written once, here. */
public final class ModTags {
    /** Namespace of the shared tags on Forge 1.20.1 (it is "c" on Fabric and NeoForge). */
    private static final String COMMON_NAMESPACE = "forge";

    /** The purified coal: the carbon of steel. */
    public static final TagKey<Item> PURIFIED_COAL = TagKey.create(Registries.ITEM,
            ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID, "purified_coal"));

    /**
     * The fuels that burn at heat level 3 in the foundry whatever their burn time (purified coal burns for
     * a moment only). The other fuels get their level from their burn time (see {@code Heat}).
     */
    public static final TagKey<Item> HEAT_3_FUELS = TagKey.create(Registries.ITEM,
            ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID, "heat_3_fuels"));

    /** The fuels that burn for the fast tier in the foundry (see {@code FuelTier}). */
    public static final TagKey<Item> FOUNDRY_FAST_FUELS = foundryFuels("fast");
    /** The fuels that burn for the moderate tier in the foundry. */
    public static final TagKey<Item> FOUNDRY_MODERATE_FUELS = foundryFuels("moderate");
    /** The fuels that burn for the long tier in the foundry. */
    public static final TagKey<Item> FOUNDRY_LONG_FUELS = foundryFuels("long");

    private static TagKey<Item> foundryFuels(String tier) {
        return TagKey.create(Registries.ITEM,
                ResourceLocation.fromNamespaceAndPath(AgeOfAlloys.MOD_ID, "foundry_" + tier + "_fuels"));
    }

    /** The tag of the ingots of a metal, for example {@code forge:ingots/bronze}. */
    public static TagKey<Item> ingot(Metal metal) {
        return TagKey.create(Registries.ITEM,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "ingots/" + metal.id()));
    }

    /** The tag of the ore blocks of a metal, for example {@code forge:ores/tin}. */
    public static TagKey<Block> oreBlock(Metal metal) {
        return TagKey.create(Registries.BLOCK,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "ores/" + metal.id()));
    }

    /** The tag of the ore items of a metal, the same name as the block tag. */
    public static TagKey<Item> oreItem(Metal metal) {
        return TagKey.create(Registries.ITEM,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "ores/" + metal.id()));
    }

    /** The tag of the block of ingots of a metal, for example {@code forge:storage_blocks/tin}. */
    public static TagKey<Block> storageBlock(Metal metal) {
        return TagKey.create(Registries.BLOCK,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "storage_blocks/" + metal.id()));
    }

    /** The tag of the item of the block of ingots of a metal. */
    public static TagKey<Item> storageBlockItem(Metal metal) {
        return TagKey.create(Registries.ITEM,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "storage_blocks/" + metal.id()));
    }

    /** The tag of the block of raw items of a metal, for example {@code forge:storage_blocks/raw_tin}. */
    public static TagKey<Block> rawStorageBlock(Metal metal) {
        return TagKey.create(Registries.BLOCK,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "storage_blocks/raw_" + metal.id()));
    }

    /** The tag of the item of the block of raw items of a metal. */
    public static TagKey<Item> rawStorageBlockItem(Metal metal) {
        return TagKey.create(Registries.ITEM,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "storage_blocks/raw_" + metal.id()));
    }

    /** The tag of the raw items of a metal, for example {@code forge:raw_materials/tin}. */
    public static TagKey<Item> rawMaterial(Metal metal) {
        return TagKey.create(Registries.ITEM,
                ResourceLocation.fromNamespaceAndPath(COMMON_NAMESPACE, "raw_materials/" + metal.id()));
    }

    private ModTags() {
    }
}
