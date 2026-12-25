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
