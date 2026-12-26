import { cacheLife } from "next/cache";
import glossaireJson from "@/data/glossaire.json";

// The languages the wiki can be translated into (French is the source), with the code DeepL expects.
export const LANGUES = { en: "EN-US", es: "ES", de: "DE" } as const;
export type LangueCible = keyof typeof LANGUES;

// Terms that must stay as they are (for example the name of the mod), and the French names of the items and
// blocks of the mod with their official English name (the one the players see in the game).
const { conserver, noms }: { conserver: string[], noms: { fr: string, en: string }[] } = glossaireJson;
const anglais = new Map(noms.map(({ fr, en }) => [fr.toLowerCase(), en]));
const termes = [...conserver, ...noms.map(({ fr }) => fr)].sort((a, b) => b.length - a.length);
const motif = termes.length > 0
  ? new RegExp(termes.map((t) => echapper(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "gi")
  : null;

function serveur(): { url: string, cle: string } | null {
  const cle = process.env.DEEPL_API_KEY?.trim();
  if (!cle) return null;
  // Keys of the free plan end with ":fx" and use another address than the paid plan.
  // DEEPL_API_URL replaces it, to test against a fake service.
  const url = process.env.DEEPL_API_URL?.trim() || (cle.endsWith(":fx") ? "https://api-free.deepl.com" : "https://api.deepl.com");
  return { url, cle };
}

export function serviceConfigure() {
  return serveur() !== null;
}

function echapper(texte: string) {
  return texte.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// The text is sent as XML: the special characters are escaped, and the glossary terms are wrapped in <x>, a tag
// that DeepL is told to leave untouched (a name of the mod is replaced by its official English name, which also
// is what players of every language see in the game, the mod having no other translation).
function versXml(texte: string) {
  const xml = echapper(texte);
  if (!motif) return xml;
  return xml.replace(motif, (trouve) => `<x>${echapper(anglais.get(trouve.toLowerCase()) ?? trouve)}</x>`);
}

function depuisXml(xml: string) {
  return xml.replace(/<\/?x>/g, "").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
}

// Asks DeepL for several texts at once (the service refuses many small simultaneous requests, and one
// request is much faster than many). DeepL answers 429 when it is asked too much: wait a little and try again.
async function appelerDeepL(textes: string[], langue: LangueCible): Promise<string[]> {
  const service = serveur();
  if (!service) throw new Error("traduction impossible");

  let reponse: Response | undefined;
  for (let essai = 0; essai < 6; essai++) {
    if (essai > 0) await new Promise((fini) => setTimeout(fini, 500 * essai));
    try {
      reponse = await fetch(`${service.url}/v2/translate`, {
        method: "POST",
        headers: { Authorization: `DeepL-Auth-Key ${service.cle}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          text: textes.map(versXml),
          source_lang: "FR",
          target_lang: LANGUES[langue],
          tag_handling: "xml",
          ignore_tags: ["x"],
        }),
        signal: AbortSignal.timeout(15_000),
      });
    } catch {
      throw new Error("traduction impossible");
    }
    if (reponse.status !== 429) break;
  }
  if (!reponse?.ok) {
    console.error(`DeepL a répondu ${reponse?.status}`);
    throw new Error("traduction impossible");
  }

  const donnees: { translations?: { text?: string }[] } = await reponse.json();
  const traduits = donnees.translations?.map((t) => t.text);
  if (!traduits || traduits.length !== textes.length || !traduits.every((t) => typeof t === "string")) {
    throw new Error("traduction impossible");
  }
  return traduits.map((t) => depuisXml(t as string));
}

// The texts that are not in the cache are asked to DeepL together: the calls that arrive within a few
// milliseconds (the texts of one request of the route) wait in a queue and leave in one request.
type Attente = { texte: string, resoudre: (traduit: string) => void, rejeter: (erreur: unknown) => void };
const files = new Map<LangueCible, Attente[]>();
const MAX_PAR_APPEL = 50;

async function viderFile(langue: LangueCible) {
  const file = files.get(langue) ?? [];
  files.delete(langue);
  for (let debut = 0; debut < file.length; debut += MAX_PAR_APPEL) {
    const lot = file.slice(debut, debut + MAX_PAR_APPEL);
    try {
      const traduits = await appelerDeepL(lot.map((a) => a.texte), langue);
      lot.forEach((a, i) => a.resoudre(traduits[i]));
    } catch (erreur) {
      lot.forEach((a) => a.rejeter(erreur));
    }
  }
}

function enFile(texte: string, langue: LangueCible): Promise<string> {
  return new Promise((resoudre, rejeter) => {
    let file = files.get(langue);
    if (!file) {
      file = [];
      files.set(langue, file);
      setTimeout(() => viderFile(langue), 15);
    }
    file.push({ texte, resoudre, rejeter });
  });
}

// Translates one text. The result is cached per text and per language, in the remote cache (shared by all the
// instances of the site) because the service has a monthly quota: a sentence is translated once for all readers.
// A failure throws, and a thrown error is not cached. What is thrown across the cache is reduced to a generic
// error (the message is lost), so the reason of the failure is found afterwards by "causeDeLEchec".
export async function traduireTexte(texte: string, langue: LangueCible): Promise<string> {
  "use cache: remote";
  cacheLife("max");
  return enFile(texte, langue);
}

// Why a translation failed, asked to the service after the fact: "quota" when the monthly quota is used up,
// "indisponible" otherwise (missing or wrong key, service down...). Not cached, and only called on failure.
export async function causeDeLEchec(): Promise<"quota" | "indisponible"> {
  const service = serveur();
  if (!service) return "indisponible";
  try {
    const reponse = await fetch(`${service.url}/v2/usage`, {
      headers: { Authorization: `DeepL-Auth-Key ${service.cle}` },
      signal: AbortSignal.timeout(5_000),
    });
    if (!reponse.ok) return "indisponible";
    const usage: { character_count?: number, character_limit?: number } = await reponse.json();
    const { character_count: utilises, character_limit: limite } = usage;
    return typeof utilises === "number" && typeof limite === "number" && utilises >= limite ? "quota" : "indisponible";
  } catch {
    return "indisponible";
  }
}
