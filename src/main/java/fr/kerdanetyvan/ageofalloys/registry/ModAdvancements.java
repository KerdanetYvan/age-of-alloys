package fr.kerdanetyvan.ageofalloys.registry;

import fr.kerdanetyvan.ageofalloys.AgeOfAlloys;
import net.minecraft.resources.ResourceLocation;

/**
 * Names of the advancements that the code gives itself, because no vanilla criterion can tell that they
 * happened. They are defined by the data generator with a criterion that nothing can fill (the "impossible"
 * trigger), then given by the code with {@code award}. The names are written once, here.
 */
public final class ModAdvancements {
    /** The hidden advancement for burning purified coal as a fuel in the foundry. */
    public static final ResourceLocation RESOURCE_WASTER =
            new ResourceLocation(AgeOfAlloys.MOD_ID, "resource_waster");
    /** Its only criterion. */
    public static final String BURNED_PURIFIED_COAL = "burned_purified_coal";

    /** The hidden advancement for wearing the full secret armor (see docs/design/armor.md, section 9). */
    public static final ResourceLocation AGAINST_THE_WAVES =
            new ResourceLocation(AgeOfAlloys.MOD_ID, "against_the_waves");
    /** Its only criterion. */
    public static final String WORE_FULL_SET = "wore_full_set";

    private ModAdvancements() {
    }
}
