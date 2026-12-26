// Shared by the server (the script of the <head>, see layout.tsx) and the client (lib/themeChoisi.ts). It has no
// "use client": a server component cannot read a value exported by a client module.
export const CLE_THEME = "aoa-theme";
export const SYSTEME_SOMBRE = "(prefers-color-scheme: dark)";

// Runs before the first paint, so a page opened in the dark theme never flashes in the light one.
export const SCRIPT_THEME = `try{var c=localStorage.getItem("${CLE_THEME}");if(c==="sombre"||(c!=="clair"&&matchMedia("${SYSTEME_SOMBRE}").matches))document.documentElement.dataset.theme="sombre"}catch(e){}`;
