package fr.kerdanetyvan.ageofalloys.content;

/**
 * The heat levels of the foundry: how hot a fuel burns, from its burn time. A recipe asks for a level,
 * and a hotter fuel also suits the cooler recipes (see docs/design/alloy-creation.md, section 4).
 * A few fuels have a level of their own that wins over their burn time (the item tag
 * {@code ageofalloys:heat_3_fuels}, read by the foundry): purified coal burns at level 3 for a moment.
 * Neutral code: it must not import anything from Forge (see docs/architecture.md).
 */
public final class Heat {
    /** The burn time, in ticks, from which a fuel reaches level 2 (coal, charcoal, blaze rod). */
    public static final int LEVEL_2_MIN_TICKS = 1600;
    /** The burn time, in ticks, from which a fuel reaches level 3 (coal block, lava bucket). */
    public static final int LEVEL_3_MIN_TICKS = 10000;
    /**
     * How long purified coal burns, in ticks (2 seconds): a heat 3 fuel, but so brief that burning it is a
     * waste, since it is the carbon of steel. In the foundry, at level 3, that is about 13 ticks.
     */
    public static final int PURIFIED_COAL_BURN_TICKS = 40;

    /** The heat level (1, 2 or 3) of a fuel that burns for the given number of ticks. */
    public static int levelOf(int burnTicks) {
        if (burnTicks >= LEVEL_3_MIN_TICKS) {
            return 3;
        } else if (burnTicks >= LEVEL_2_MIN_TICKS) {
            return 2;
        } else {
            return 1;
        }
    }

    /**
     * How many ticks of fuel the foundry burns each game tick: the heat level of the fire. A hotter fire
     * burns its fuel faster, so a coal block lasts a third of its burn time (see
     * docs/design/alloy-creation.md, section 4). Never below 1: a fire always burns down.
     */
    public static int burnSpeed(int heatLevel) {
        return Math.max(heatLevel, 1);
    }

    private Heat() {
    }
}
