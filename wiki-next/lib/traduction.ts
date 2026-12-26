import { cacheLife } from "next/cache";
import glossaireJson from "@/data/glossaire.json";

// The languages the wiki can be translated into (French is the source), with the code DeepL expects.
export const LANGUES = { en: "EN-US", es: "ES", de: "DE" } as const;
export type LangueCible = keyof typeof LANGUES;

// Terms that must stay as they are (for example the name of the mod).
const glossaire: string[] = glossaireJson;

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

// The text is sent as XML: the special characters are escaped and the glossary terms are wrapped in <x>,
// a tag that DeepL is told to leave untouched.
function versXml(texte: string) {
  let xml = texte.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  for (const terme of glossaire) {
    const echappe = terme.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    xml = xml.replaceAll(echappe, `<x>${echappe}</x>`);
  }
  return xml;
}

function depuisXml(xml: string) {
  return xml.replace(/<\/?x>/g, "").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
}

// Translates one text. The result is cached per text and per language, in the remote cache (shared by all the
// instances of the site) because the service has a monthly quota: a sentence is translated once for all readers.
// A failure throws, and a thrown error is not cached. What is thrown across the cache is reduced to a generic
// error (the message is lost), so the reason of the failure is found afterwards by "causeDeLEchec".
export async function traduireTexte(texte: string, langue: LangueCible): Promise<string> {
  "use cache: remote";
  cacheLife("max");

  const service = serveur();
  if (!service) throw new Error("traduction impossible");

  let reponse: Response;
  try {
    reponse = await fetch(`${service.url}/v2/translate`, {
      method: "POST",
      headers: { Authorization: `DeepL-Auth-Key ${service.cle}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        text: [versXml(texte)],
        source_lang: "FR",
        target_lang: LANGUES[langue],
        tag_handling: "xml",
        ignore_tags: ["x"],
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new Error("traduction impossible");
  }

  if (!reponse.ok) throw new Error("traduction impossible");

  const donnees: { translations?: { text?: string }[] } = await reponse.json();
  const traduit = donnees.translations?.[0]?.text;
  if (typeof traduit !== "string") throw new Error("traduction impossible");
  return depuisXml(traduit);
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
