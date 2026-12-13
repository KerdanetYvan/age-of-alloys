package fr.kerdanetyvan.ageofalloys.content;

/**
 * How long a fuel burns in the foundry, whatever its burn time in a furnace and its heat level: three
 * durations instead of one per fuel, so that a fuel makes about as many ingots as in a furnace (see
 * docs/design/alloy-creation.md, section 4). The tier of the fuels we named is set by item tags; the
 * others follow {@link #fallback}.
 * Neutral code: it must not import anything from Forge (see docs/architecture.md).
 */
public enum FuelTier {
    /** Half of a recipe batch (a batch takes 200 ticks). */
    FAST(100),
    /** Two batches. */
    MODERATE(400),
    /** Eight batches. */
    LONG(1600),
    /**
     * The three tiers of the fuels that are too hot for a foundry (see {@link #boosted}): they burn longer than
     * {@link #LONG}, as the reward of a foundry that cannot use their heat. Provisional values.
     */
    LONG_PLUS(2400),
    LONG_PLUS_PLUS(3200),
    LONG_PLUS_PLUS_PLUS(4800);

    private final int ticks;

    FuelTier(int ticks) {
        this.ticks = ticks;
    }

    /** How many ticks a fuel of this tier burns in the foundry. */
    public int ticks() {
        return ticks;
    }

    /**
     * The tier of a fuel that is hotter than the foundry can use, so that it only counts as the hottest fuel the
     * foundry accepts: fast becomes long+, moderate long++, long (and longer) long+++.
     */
    public FuelTier boosted() {
        return switch (this) {
            case FAST -> LONG_PLUS;
            case MODERATE -> LONG_PLUS_PLUS;
            default -> LONG_PLUS_PLUS_PLUS;
        };
    }

    /**
     * The tier of a fuel that no tag names (the wood of the game, the fuels of other mods): a heat 1 fuel
     * follows its burn time (300 ticks and more is long, 150 to 299 moderate, less fast), a hotter one is
     * moderate.
     */
    public static FuelTier fallback(int heatLevel, int burnTicks) {
        if (heatLevel > 1) {
            return MODERATE;
        }
        if (burnTicks >= 300) {
            return LONG;
        } else if (burnTicks >= 150) {
            return MODERATE;
        } else {
            return FAST;
        }
    }
}
