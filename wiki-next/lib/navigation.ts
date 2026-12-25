import type { SectionNav } from "./types";

// The tabs of the header, in display order. Used by the desktop tabs and the mobile menu.
export const sections: SectionNav[] = [
  { id: "accueil", label: "ACCUEIL", href: "/" },
  {
    id: "demarrer",
    label: "DÉMARRER",
    href: "/demarrer",
    liens: [
      { label: "Installation", href: "/demarrer/installation" },
      { label: "Comment jouer", href: "/demarrer/comment-jouer" },
    ],
  },
  {
    id: "contenu",
    label: "CONTENU DU MOD",
    href: "/contenu",
    liens: [
      { label: "Minerais", href: "/contenu/minerais" },
      { label: "Alliages", href: "/contenu/alliages" },
      { label: "Fonderie", href: "/contenu/fonderie" },
      { label: "Objets et armures", href: "/contenu/objets" },
    ],
  },
  { id: "recettes", label: "RECETTES", href: "/recettes" },
  {
    id: "ressources",
    label: "RESSOURCES",
    href: "/ressources",
    liens: [
      { label: "Historique des versions", href: "/ressources/historique" },
      { label: "FAQ et assistance", href: "/ressources/faq" },
      { label: "Crédits et licence", href: "/ressources/credits" },
    ],
  },
];
