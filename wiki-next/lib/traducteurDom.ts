import type { LangueChoisie } from "./langueChoisie";

// Translates the text that is on the page, in place, through the route /api/traduire. Nothing in the components
// knows about it: the page is rendered in French, then the text nodes (and a few attributes) are replaced by their
// translation. The French text is kept, so that going back to French gives exactly the original page.

const ATTRIBUTS = ["alt", "aria-label", "title", "placeholder"];
const BALISES_IGNOREES = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"]);
// Same limits as the route (see app/api/traduire/route.ts), with some margin.
const MAX_TEXTES = 50;
const MAX_CARACTERES = 4500;
const REQUETES_EN_PARALLELE = 2;

type Element_ = { noeud: Text } | { element: Element, attribut: string };
type Suivi = { original: string, traduit: string, debut: string, fin: string };

// A translation already obtained is kept for the whole visit: going to another page does not ask for it again.
const memoire = new Map<string, string>();

// Only text that has real words: no number, no version, no symbol.
function aTraduire(texte: string) {
  return /\p{L}{2,}/u.test(texte);
}

function ignore(element: Element | null) {
  return !element || BALISES_IGNOREES.has(element.tagName) || element.closest('[translate="no"]') !== null;
}

export function demarrerTraduction(langue: Exclude<LangueChoisie, "fr">, surEtat: (etat: "en-cours" | "repos" | "indisponible") => void) {
  const suivis = new Map<Text, Suivi>();
  const suivisAttributs = new Map<Element, Map<string, Suivi>>();
  let actif = true;
  let enAttente = false;
  let minuteur: ReturnType<typeof setTimeout> | undefined;
  let enCours = 0;

  function collecter(racine: Node, elements: Element_[]) {
    const parcours = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
    for (let n = parcours.nextNode(); n; n = parcours.nextNode()) {
      const noeud = n as Text;
      const suivi = suivis.get(noeud);
      // The text of a node that we translated is not ours to translate again, unless React wrote a new one.
      if (suivi && noeud.nodeValue === suivi.debut + suivi.traduit + suivi.fin) continue;
      if (ignore(noeud.parentElement) || !aTraduire(noeud.nodeValue ?? "")) continue;
      elements.push({ noeud });
    }
    if (racine instanceof Element) {
      const selecteur = ATTRIBUTS.map((a) => `[${a}]`).join(",");
      const avecAttributs = racine.matches(selecteur) ? [racine] : [];
      avecAttributs.push(...racine.querySelectorAll(selecteur));
      for (const element of avecAttributs) {
        if (ignore(element)) continue;
        for (const attribut of ATTRIBUTS) {
          const valeur = element.getAttribute(attribut);
          const suivi = suivisAttributs.get(element)?.get(attribut);
          if (!valeur || !aTraduire(valeur)) continue;
          if (suivi && valeur === suivi.traduit) continue;
          elements.push({ element, attribut });
        }
      }
    }
  }

  function lireTexte(e: Element_) {
    return "noeud" in e ? (e.noeud.nodeValue ?? "") : (e.element.getAttribute(e.attribut) ?? "");
  }

  function appliquer(e: Element_, original: string, traduit: string) {
    const debut = original.match(/^\s*/)?.[0] ?? "";
    const fin = original.match(/\s*$/)?.[0] ?? "";
    const nu = original.trim();
    if ("noeud" in e) {
      e.noeud.nodeValue = debut + traduit + fin;
      suivis.set(e.noeud, { original: nu, traduit, debut, fin });
    } else {
      e.element.setAttribute(e.attribut, traduit);
      const attributs = suivisAttributs.get(e.element) ?? new Map<string, Suivi>();
      attributs.set(e.attribut, { original: nu, traduit, debut: "", fin: "" });
      suivisAttributs.set(e.element, attributs);
    }
  }

  async function demander(textes: string[]): Promise<string[]> {
    const reponse = await fetch("/api/traduire", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ langue, textes }),
    });
    if (!reponse.ok) throw new Error(String(reponse.status));
    const donnees: { textes: string[] } = await reponse.json();
    return donnees.textes;
  }

  async function traiter(elements: Element_[]) {
    // The texts that are not known yet, once each, cut into requests that respect the limits of the route.
    const aDemander = [...new Set(elements.map((e) => lireTexte(e).trim()))].filter((t) => !memoire.has(`${langue}|${t}`) && t.length <= MAX_CARACTERES);
    const lots: string[][] = [];
    let lot: string[] = [];
    let taille = 0;
    for (const texte of aDemander) {
      if (lot.length >= MAX_TEXTES || taille + texte.length > MAX_CARACTERES) {
        lots.push(lot);
        lot = [];
        taille = 0;
      }
      lot.push(texte);
      taille += texte.length;
    }
    if (lot.length > 0) lots.push(lot);

    let suivant = 0;
    async function ouvrier() {
      while (actif && suivant < lots.length) {
        const courant = lots[suivant++];
        const traduits = await demander(courant);
        courant.forEach((texte, i) => memoire.set(`${langue}|${texte}`, traduits[i]));
      }
    }
    await Promise.all(Array.from({ length: Math.min(REQUETES_EN_PARALLELE, lots.length) }, ouvrier));
    if (!actif) return;

    for (const e of elements) {
      const brut = lireTexte(e);
      const traduit = memoire.get(`${langue}|${brut.trim()}`);
      if (traduit !== undefined) appliquer(e, brut, traduit);
    }
  }

  async function passer() {
    enAttente = false;
    if (!actif) return;
    const elements: Element_[] = [];
    collecter(document.body, elements);
    if (elements.length === 0) {
      if (enCours === 0) surEtat("repos");
      return;
    }
    enCours++;
    surEtat("en-cours");
    try {
      await traiter(elements);
      enCours--;
      if (actif && enCours === 0) surEtat("repos");
    } catch {
      // The service does not answer (quota, breakdown, missing key): the page stays in French.
      enCours--;
      if (actif) {
        arreter(false);
        surEtat("indisponible");
      }
    }
  }

  function programmer() {
    if (enAttente || !actif) return;
    enAttente = true;
    minuteur = setTimeout(passer, 150);
  }

  const observateur = new MutationObserver(programmer);

  // Hydration of the page must be over before its text is touched.
  const depart = setTimeout(() => {
    if (!actif) return;
    observateur.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTS });
    passer();
  }, 400);

  function arreter(restaurer: boolean) {
    actif = false;
    clearTimeout(depart);
    clearTimeout(minuteur);
    observateur.disconnect();
    if (!restaurer) return;
    for (const [noeud, suivi] of suivis) {
      if (noeud.isConnected && noeud.nodeValue === suivi.debut + suivi.traduit + suivi.fin) noeud.nodeValue = suivi.debut + suivi.original + suivi.fin;
    }
    for (const [element, attributs] of suivisAttributs) {
      for (const [attribut, suivi] of attributs) {
        if (element.isConnected && element.getAttribute(attribut) === suivi.traduit) element.setAttribute(attribut, suivi.original);
      }
    }
  }

  return () => arreter(true);
}
