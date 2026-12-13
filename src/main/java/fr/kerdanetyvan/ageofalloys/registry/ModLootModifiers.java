package fr.kerdanetyvan.ageofalloys.registry;

import com.mojang.serialization.Codec;
import com.mojang.serialization.codecs.RecordCodecBuilder;
import fr.kerdanetyvan.ageofalloys.AgeOfAlloys;
import it.unimi.dsi.fastutil.objects.ObjectArrayList;
import net.minecraft.world.item.Item;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.level.storage.loot.LootContext;
import net.minecraft.world.level.storage.loot.predicates.LootItemCondition;
import net.minecraftforge.common.loot.IGlobalLootModifier;
import net.minecraftforge.common.loot.LootModifier;
import net.minecraftforge.eventbus.api.IEventBus;
import net.minecraftforge.registries.DeferredRegister;
import net.minecraftforge.registries.ForgeRegistries;
import net.minecraftforge.registries.RegistryObject;
import org.jetbrains.annotations.NotNull;

/**
 * Registration of the global loot modifiers of the mod. Forge-specific, so it lives in the registry package.
 *
 * <p>A global loot modifier changes the loot of a table that belongs to someone else (here the vanilla chests),
 * without replacing the table, so it stays compatible with the other mods that change the same chests.
 */
public final class ModLootModifiers {
    private static final DeferredRegister<Codec<? extends IGlobalLootModifier>> SERIALIZERS =
            DeferredRegister.create(ForgeRegistries.Keys.GLOBAL_LOOT_MODIFIER_SERIALIZERS, AgeOfAlloys.MOD_ID);

    /** Adds one item to the loot when the conditions of the modifier are met. */
    public static final RegistryObject<Codec<? extends IGlobalLootModifier>> ADD_ITEM =
            SERIALIZERS.register("add_item", () -> AddItemModifier.CODEC);

    /** The modifier: its conditions (which table, which chance) are written in its JSON file by the data generation. */
    public static final class AddItemModifier extends LootModifier {
        public static final Codec<AddItemModifier> CODEC = RecordCodecBuilder.create(instance ->
                codecStart(instance)
                        .and(ForgeRegistries.ITEMS.getCodec().fieldOf("item").forGetter(modifier -> modifier.item))
                        .apply(instance, AddItemModifier::new));

        private final Item item;

        public AddItemModifier(LootItemCondition[] conditions, Item item) {
            super(conditions);
            this.item = item;
        }

        @Override
        protected @NotNull ObjectArrayList<ItemStack> doApply(ObjectArrayList<ItemStack> loot, LootContext context) {
            loot.add(new ItemStack(item));
            return loot;
        }

        @Override
        public Codec<? extends IGlobalLootModifier> codec() {
            return CODEC;
        }
    }

    public static void register(IEventBus modEventBus) {
        SERIALIZERS.register(modEventBus);
    }

    private ModLootModifiers() {
    }
}
