import LienVersion from "./LienVersion";
import Logo from "./Logo";

const colonnes = [
  {
    titre: "LE MOD",
    liens: [
      { label: "Accueil", href: "/" },
      { label: "Installation", href: "/demarrer/installation" },
      { label: "Comment jouer", href: "/demarrer/comment-jouer" },
    ],
  },
  {
    titre: "CONTENU",
    liens: [
      { label: "Minerais", href: "/contenu/minerais" },
      { label: "Alliages", href: "/contenu/alliages" },
      { label: "Fonderie", href: "/contenu/fonderie" },
      { label: "Objets et armures", href: "/contenu/objets" },
      { label: "Recettes", href: "/recettes" },
    ],
  },
  {
    titre: "RESSOURCES",
    liens: [
      { label: "Historique des versions", href: "/ressources/historique" },
      { label: "FAQ et assistance", href: "/ressources/faq" },
      { label: "Crédits et licence", href: "/ressources/credits" },
    ],
  },
  {
    titre: "LIENS",
    liens: [
      { label: "CurseForge", href: "#" },
      { label: "GitHub", href: "https://github.com/KerdanetYvan/age-of-alloys" },
      { label: "Releases", href: "https://github.com/KerdanetYvan/age-of-alloys/releases" },
      { label: "Documentation développeurs", href: process.env.URL_DEV_DOC?.trim() ?? "" },
    ],
  },
  {
    titre: "LÉGAL",
    liens: [
      { label: "Mentions légales", href: "/legal/mentions" },
      { label: "Politique de confidentialité", href: "/legal/confidentialite" },
    ],
  },
];

export default function PiedDePage() {
  return (
    <footer className="bg-encre text-papier">
      <div className="flex h-2" aria-hidden="true">
        <div className="flex-1 bg-chaleur-1" />
        <div className="flex-1 bg-chaleur-2" />
        <div className="flex-1 bg-chaleur-3" />
        <div className="flex-1 bg-chaleur-4" />
        <div className="flex-1 bg-chaleur-5" />
        <div className="flex-1 bg-chaleur-6" />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-9 px-5 py-10 sm:px-10 lg:px-20 lg:py-12">
        {/* Brand block on its own row, then the link columns in a wrapping grid. */}
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-3">
              <Logo taille="petit" />
              <span className="font-titre text-[28px] font-semibold leading-8">
                AGE OF ALLOYS
              </span>
            </div>
            <span className="text-[14px] leading-[22px] text-pied-texte">
              The best of every metal
            </span>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:flex lg:gap-x-10">
            {colonnes.map((colonne) => (
              <div
                key={colonne.titre}
                className="flex flex-col gap-2 text-[14px] leading-[22px]"
              >
                <span className="font-rustre font-bold leading-4 tracking-[0.06em] text-chaleur-5">
                  {colonne.titre}
                </span>
                {colonne.liens.filter((lien) => lien.href !== "").map((lien) => (
                  <LienVersion key={lien.label} href={lien.href}>
                    {lien.label}
                  </LienVersion>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="text-[12px] font-medium leading-4 text-pied-texte">
          © 2026 Kerdanet Yvan, All Rights Reserved. Certaines textures dérivent
          de celles de Minecraft (propriété de Mojang/Microsoft), et les recettes
          montrent des textures du jeu. Produit non officiel : ni approuvé par
          Mojang ou Microsoft, ni associé à eux.
        </p>
      </div>
    </footer>
  );
}
