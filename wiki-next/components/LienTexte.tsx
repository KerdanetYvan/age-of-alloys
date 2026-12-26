import type { LienTexte as Lien } from "@/lib/types";
import LienVersion from "./LienVersion";

// "Voir l'installation →": a link of the wiki (kept in the chosen version) or an external one (new tab).
export default function LienTexte({ lien }: { lien: Lien }) {
  const classes = "text-[17px] font-semibold leading-[27px] text-cuivre hover:underline";

  if (lien.href.startsWith("/")) {
    return <LienVersion href={lien.href} className={classes}>{lien.texte} →</LienVersion>;
  }
  return <a href={lien.href} target="_blank" rel="noopener noreferrer" className={classes}>{lien.texte} →</a>;
}
