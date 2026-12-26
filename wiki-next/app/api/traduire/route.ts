import { causeDeLEchec, LANGUES, serviceConfigure, traduireTexte, type LangueCible } from "@/lib/traduction";

// Limits of one request: the service has a monthly quota, so a request stays small.
const MAX_TEXTES = 50;
const MAX_CARACTERES = 5000;
const MAX_CORPS = 50_000;

function erreur(statut: number, message: string) {
  return Response.json({ erreur: message }, { status: statut });
}

// POST { langue: "en" | "es" | "de", textes: string[] } -> { textes: string[] }, in the same order.
export async function POST(request: Request) {
  // Only the pages of the site may call this route. This is not a protection against a determined caller
  // (the header can be forged): the real limits are the quota of the service and the rate limit of Vercel.
  const origine = request.headers.get("origin");
  if (!origine || new URL(origine).host !== request.headers.get("host")) return erreur(403, "Origine refusée.");

  const brut = await request.text();
  if (brut.length > MAX_CORPS) return erreur(413, "Requête trop grosse.");

  let corps: unknown;
  try {
    corps = JSON.parse(brut);
  } catch {
    return erreur(400, "Corps JSON invalide.");
  }
  const { langue, textes } = (corps ?? {}) as { langue?: unknown, textes?: unknown };
  if (typeof langue !== "string" || !Object.hasOwn(LANGUES, langue)) return erreur(400, "Langue non prise en charge.");
  if (!Array.isArray(textes) || textes.length === 0 || !textes.every((t) => typeof t === "string")) {
    return erreur(400, "Il faut une liste non vide de textes.");
  }
  if (textes.length > MAX_TEXTES) return erreur(413, "Trop de textes.");
  if (textes.reduce((total, t) => total + t.length, 0) > MAX_CARACTERES) return erreur(413, "Textes trop longs.");

  if (!serviceConfigure()) return erreur(503, "Service de traduction non configuré.");

  try {
    // Each text has its own cache entry; the ones that are not cached are asked to the service together.
    const traduits = await Promise.all(
      (textes as string[]).map((texte) => (texte.trim() === "" ? texte : traduireTexte(texte, langue as LangueCible))),
    );
    return Response.json({ textes: traduits });
  } catch {
    if ((await causeDeLEchec()) === "quota") return erreur(429, "Quota de traduction atteint.");
    return erreur(503, "Service de traduction indisponible.");
  }
}
