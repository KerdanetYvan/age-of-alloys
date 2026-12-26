// Fichier répertoriant tout les types de la couche de données JSON `wiki-next/data/*.json`

export type ChangelogVersion = {
    version: string;
    dev?: boolean;
    beta?: boolean;
    stable?: boolean;
    date?: string;
    summary?: string;
    added?: string[];
    changed?: string[];
    fixed?: string[];
    removed?: string[];
}

// Badge shown next to a version, as in the mockup. Derived from the data, never written in the JSON.
export type BadgeVersion = "dev" | "beta" | "latest" | "stable";

// What the version selector needs: no need to send the whole notes to the browser.
// `badges` is sorted by importance: the first one is shown with its text, the others as icons.
export type VersionRef = {
    version: string;
    badges: BadgeVersion[];
};

export type Skeleton = {
    id: string;
    name: string;
    since: string;
    until?: string;
    // An entry of the mod that the wiki must never show (declared so that the checks know it exists).
    secret?: boolean;
}

export type Item = Skeleton & {
    image: string; // Chemin de l'image
}

export type VanillaItem = Omit<Item, "since" | "until">;

export type Block = Skeleton & {
    image: string;
}

export type Ingredient = {
    item: string;
    count: number;
}

export type Recipe = Omit<Skeleton, "name"> & {
    result: string;
    count: number;
    kind: "crafting" | "smelting" | "blasting" | "foundry" | "smithing";
    ingredients: Ingredient[];
    grid?: string[];
    heat?: number;
    time?: number;
}

export type Ore = Skeleton & {
    raw: string;
    ingot: string;
    alloy: string;
    height: string; // text shown to the reader ("-24 à 80")
    yMin: number; // the same range as numbers, to draw the depth chart
    yMax: number;
    pickaxe: string;
    note: string;
    blocks: string[];
    veins: number;
    size: number;
}

// A slot of a recipe window: the picture of the item and, when it matters, how many.
export type CaseRecette = { image: string; nombre?: number };

// What the window of the recipe shows (in the modal), by kind of recipe.
export type FenetreRecette =
    | { genre: "foundry"; ingredients: CaseRecette[]; combustible: CaseRecette; resultat: CaseRecette; chaleur: string }
    | { genre: "crafting"; grille: string[]; resultat: CaseRecette }
    | { genre: "cuisson"; entree: CaseRecette; resultat: CaseRecette }
    | { genre: "smithing"; entrees: CaseRecette[]; resultat: CaseRecette };

// A recipe ready to be shown: the card of the grid and the content of its modal. Built on the server.
export type CarteRecette = {
    id: string;
    resultat: string; // the id of the item the recipe gives
    kind: Recipe["kind"];
    nomType: string;
    nom: string;
    image: string;
    ingredients: { nom: string; image: string }[];
    resume: string; // the last line of the card
    legende: string; // "3 lingots de cuivre + ... donnent ..."
    pied: string; // the line under the window ("Chaleur 1 · 10 s")
    fenetre: FenetreRecette;
    details: { nom: string; valeur: string }[];
    note?: string;
    lien?: { texte: string; href: string };
};

// All the ways to get one item, as one card of the grid. Its modal shows every way, one after the other.
export type GroupeRecette = {
    id: string;
    nom: string;
    image: string;
    types: { kind: Recipe["kind"]; nomType: string }[]; // the distinct kinds of its recipes
    ingredients: { nom: string; image: string }[]; // the distinct ingredients of all its recipes
    resume: string; // the last line of the card
    variantes: CarteRecette[];
};

// One trait of an alloy: the item that illustrates it, a title and a text.
export type Trait = { icon: string; title: string; text: string };

// Protection points and durability of one armor piece, or of a whole set.
export type PieceArmure = { protection: number; durability: number };

// Numbers of the tools and weapons of an alloy. Decimals are texts ("7,5") so that they keep their comma.
export type StatsOutils = {
    durability: number;
    speed: string;
    special?: { value: string; label: string }; // faster mining on some blocks
    enchant: number;
    damage: string;
    attack: string;
};

export type StatsArmure = {
    pieces: Record<"helmet" | "chestplate" | "leggings" | "boots", PieceArmure>;
    total: PieceArmure;
    toughness: number;
    enchant: number;
};

// A group of fuels shown on one row of the burn time table. The durations are in ticks (20 per second)
// and change with the version: each period of versions has its own.
export type FuelData = Skeleton & {
    heat: number;
    icons: string[]; // ids of the items drawn on the row
    durations: { since: string; until?: string; foundry: number; high?: number }[];
}

// The same fuel for one version: `high` only exists from the version that has the high foundry.
export type Fuel = Omit<FuelData, "durations"> & { foundry: number; high?: number };

// One of the short texts of "how to use it" and one of the three heat levels, as they are written on the page.
export type TexteFonderie = { id: string; since: string; title: string; text: string };
export type NiveauChaleur = { level: number; condition: string; examples: string[]; text: string };
export type Fonderie = { howto: TexteFonderie[]; levels: NiveauChaleur[] };

// A value that holds for a range of versions. A list of them says how it changed (`until` is included).
export type Versionne<T> = { since: string; until?: string; value: T };

// The same range for a group of numbers: the fields sit next to `since`, not under `value`.
export type Periode<T> = T & { since: string; until?: string };

// What alloys.json holds: the texts, the stats and the traits that change with the version are lists.
export type AlloyData = Skeleton & Omit<Alloy, "role" | "mod" | "traits" | "tools" | "armor"> & {
    role: Versionne<string>[];
    mod: Versionne<string>[];
    traits: Periode<Trait>[];
    tools: Periode<StatsOutils>[];
    armor: Periode<StatsArmure>[];
}

// Iron and diamond, the Minecraft values the alloys are compared to. `icons` says which item draws each family.
export type Reference = {
    id: string;
    name: string;
    icons: { tools?: string; weapons?: string; armor?: string };
    tools?: StatsOutils;
    armor?: StatsArmure;
}

// The one sentence of each row of the Objets page, by alloy and by family of gear.
export type PhrasesObjets = Record<string, Record<"tools" | "weapons" | "armor", Versionne<string>[]>>;

// A group of the "Materials and blocks" section: its items only show where they exist in the version.
export type GroupeMateriaux = { id: string; title: string; text: string; items: string[] };

export type Alloy = Skeleton & {
    role: string;
    ingot: string;
    block: string;
    heat: number;
    batch: number;
    gear: string[];
    fuel: string; // the fuel the heat asks for, as a sentence
    fuelItem: string; // id of the item shown as the fuel in the recipe picture
    real: string; // "In real life" text
    mod: string; // "In the mod" text
    traits: Trait[];
    tools: StatsOutils;
    armor?: StatsArmure; // armor arrives in v0.3.0
}

// --- Navigation of the header ------------------------------------------------------------

export type LienMenu = {
    label: string;
    href: string;
}

// A tab of the header. A tab with `liens` opens a dropdown menu; without, it is a simple link.
export type SectionNav = {
    id: "accueil" | "demarrer" | "contenu" | "recettes" | "ressources";
    label: string;
    href: string;
    liens?: LienMenu[];
}

// The tab of the current page ("none" for a page that has no tab).
export type Onglet = SectionNav["id"] | "none";

// The one menu of the header that is open right now, or null when all are closed.
export type MenuOuvert = "demarrer" | "contenu" | "ressources" | "version" | "reglages" | "mobile" | null;

// --- Pages "Démarrer" (data/demarrer.json) ------------------------------------------------

// A button on a step of the installation. `principal` is the colored one, the other is neutral.
export type BoutonEtape = {
    label: string;
    href: string; // "{version}" is replaced by the displayed version
    icone: string;
    iconeDroite: string;
    principal: boolean;
    telechargement: boolean; // direct download of a file: same tab, no new tab
}

export type EtapeInstallation = {
    titre: string;
    texte: string; // "{version}" is replaced by the displayed version
    bouton?: BoutonEtape;
}

// One tab of the installation card (CurseForge, Forge).
export type MethodeInstallation = {
    id: string;
    titre: string;
    icone: string;
    intro: string;
    etapes: EtapeInstallation[];
}

// "MINECRAFT / 1.20.1 / Java Edition"
export type Specification = {
    nom: string;
    valeur: string;
    detail: string;
}

// A link at the end of an answer or of a text: "href" starting with "/" stays inside the wiki.
export type LienTexte = {
    texte: string;
    href: string;
}

// A question of the FAQ page, with an optional link under its answer.
export type QuestionRessource = {
    question: string;
    reponse: string;
    lien?: LienTexte;
}

export type SectionFaq = {
    titre: string;
    questions: QuestionRessource[];
}

export type Faq = {
    intro: string;
    sections: SectionFaq[];
}

// A piece of a paragraph: plain text, or a link when "href" is there.
export type Segment = {
    texte: string;
    href?: string;
}

export type Credits = {
    intro: string;
    mod: Segment[];
    licence: string;
    permis: string[];
    interdit: string[];
    lienLicence: LienTexte;
    mojang: string;
}

export type QuestionFaq = {
    question: string;
    reponse: string;
}

// One banner of "Comment jouer".
export type PremierPas = {
    icone: string;
    titre: string;
    texte: string;
    image: string;
}

export type Demarrer = {
    prerequis: Specification[];
    methodes: MethodeInstallation[];
    faq: QuestionFaq[];
    premiersPas: PremierPas[];
}

// A piece of a legal text. "aTrouver" marks a piece that the editor still has to fill in (shown in copper);
// "href" makes it a link.
export type SegmentLegal = {
    texte: string;
    href?: string;
    aTrouver?: boolean;
}

// A section of a legal page: a title, then a paragraph, a bullet list, or both (the paragraph comes first).
export type SectionLegale = {
    titre: string;
    texte?: SegmentLegal[];
    lignes?: SegmentLegal[][];
}

// One dated text of the privacy policy. "date" is ISO (YYYY-MM-DD); the page shows the most recent one.
export type VersionPolitique = {
    date: string;
    sections: SectionLegale[];
}

export type Politique = {
    titre: string;
    intro: string;
    versions: VersionPolitique[];
}

export type PageLegale = {
    titre: string;
    intro: SegmentLegal[];
    sections: SectionLegale[];
}
