package fr.kerdanetyvan.ageofalloys.event;

import fr.kerdanetyvan.ageofalloys.AgeOfAlloys;
import fr.kerdanetyvan.ageofalloys.content.AlloySet;
import fr.kerdanetyvan.ageofalloys.content.SetBonus;
import fr.kerdanetyvan.ageofalloys.registry.ModAdvancements;
import fr.kerdanetyvan.ageofalloys.registry.ModArmorMaterials;
import net.minecraft.advancements.Advancement;
import net.minecraft.server.level.ServerPlayer;
import net.minecraft.world.entity.LivingEntity;
import net.minecraft.world.entity.ai.memory.MemoryModuleType;
import net.minecraft.world.entity.monster.warden.Warden;
import net.minecraft.world.entity.player.Player;
import net.minecraftforge.event.TickEvent;
import net.minecraftforge.event.VanillaGameEvent;
import net.minecraftforge.eventbus.api.SubscribeEvent;
import net.minecraftforge.fml.common.Mod;

/**
 * The effects of the tinfoil hat armor (see docs/design/armor.md, section 9). The helmet alone keeps the
 * endermen calm: that is done by the item itself ({@code isEnderMask}). The full set hides the player from the
 * warden, which has four ways to notice someone:
 * <ul>
 *   <li>vibrations (steps, jumps, placed blocks...): the game events of the player are cancelled;</li>
 *   <li>its sense of smell, its touch and the hits it takes: they all end in anger against the player, or in a
 *       target, which {@link #onPlayerTick} clears for the wardens around.</li>
 * </ul>
 * The warden decides by itself whom it may target and this cannot be changed without altering its code, hence
 * this clean-up. Not marked client-only: the effects must also run on a dedicated server.
 */
@Mod.EventBusSubscriber(modid = AgeOfAlloys.MOD_ID)
public final class TinfoilEffects {
    /** Full set: what the player does makes no vibration, so nothing hears it, the warden included. */
    @SubscribeEvent
    public static void onVanillaGameEvent(VanillaGameEvent event) {
        if (event.getCause() instanceof LivingEntity cause
                && AlloySet.isComplete(cause, ModArmorMaterials.TINFOIL)) {
            event.setCanceled(true);
        }
    }

    /**
     * Full set: the wardens around forget the player. The warden senses the nearest creature by itself, adds
     * anger when it sniffs or is touched, and targets whoever hits it: so every few ticks its anger against the
     * player, its target and its memory of the nearest creature are cleared if they are the player.
     */
    @SubscribeEvent
    public static void onPlayerTick(TickEvent.PlayerTickEvent event) {
        if (event.phase != TickEvent.Phase.END || !event.side.isServer()) {
            return;
        }
        Player player = event.player;
        if (player.tickCount % SetBonus.TINFOIL_WARDEN_CHECK_INTERVAL_TICKS != 0
                || !AlloySet.isComplete(player, ModArmorMaterials.TINFOIL)) {
            return;
        }
        awardAdvancement(player);
        for (Warden warden : player.level().getEntitiesOfClass(Warden.class,
                player.getBoundingBox().inflate(SetBonus.TINFOIL_WARDEN_RADIUS))) {
            warden.clearAnger(player);
            forget(warden, MemoryModuleType.ATTACK_TARGET, player);
            forget(warden, MemoryModuleType.NEAREST_ATTACKABLE, player);
        }
    }

    /** Gives the hidden advancement of the armor, once. */
    private static void awardAdvancement(Player player) {
        if (!(player instanceof ServerPlayer serverPlayer)) {
            return;
        }
        Advancement advancement = serverPlayer.server.getAdvancements().getAdvancement(ModAdvancements.AGAINST_THE_WAVES);
        if (advancement != null && !serverPlayer.getAdvancements().getOrStartProgress(advancement).isDone()) {
            serverPlayer.getAdvancements().award(advancement, ModAdvancements.WORE_FULL_SET);
        }
    }

    /** Erases a memory of the warden when it holds the player. */
    private static void forget(Warden warden, MemoryModuleType<LivingEntity> memory, Player player) {
        if (warden.getBrain().getMemory(memory).filter(remembered -> remembered == player).isPresent()) {
            warden.getBrain().eraseMemory(memory);
        }
    }

    private TinfoilEffects() {
    }
}
