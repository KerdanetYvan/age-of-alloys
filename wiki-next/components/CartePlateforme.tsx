import Image from "next/image";
import { getLatestPublished } from "@/lib/donnees";

const plateformes = (version: string) => ({
  curseforge: {
    surtitre: "TÉLÉCHARGER",
    nom: "CurseForge",
    detail: `Forge 1.20.1 · v${version}`,
    logo: "/images/accueil/logo-curseforge.svg",
    logoFond: "/images/accueil/logo-curseforge-fond.svg",
    fond: "linear-gradient(90deg, #f16436 0%, #f1643640 100%), #261a14",
  },
  ticket: {
    surtitre: "OUVRIR UN TICKET",
    nom: "GitHub",
    detail: "Une question, un bug ?",
    logo: "/images/accueil/logo-github.svg",
    logoFond: "/images/accueil/logo-github-fond.svg",
    fond: "linear-gradient(90deg, #4d5763 0%, #4d576340 100%), #1a1c21",
  },
  github: {
    surtitre: "VOIR LE CODE",
    nom: "GitHub",
    detail: "Releases et code",
    logo: "/images/accueil/logo-github.svg",
    logoFond: "/images/accueil/logo-github-fond.svg",
    fond: "linear-gradient(90deg, #4d5763 0%, #4d576340 100%), #1a1c21",
  },
});

// The CurseForge card shows the version that can be downloaded: the latest published one.
export default function CartePlateforme({ plateforme, href }: { plateforme: "github" | "curseforge" | "ticket", href: string}) {
  const p = plateformes(getLatestPublished().version)[plateforme];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative flex flex-1 items-center gap-3.5 overflow-hidden rounded-2xl border-3 border-contour p-5.5 text-blanc shadow-autocollant ${plateforme === "ticket" ? "max-md:flex-col max-md:items-stretch max-md:gap-4" : ""}`}
      style={{ background: p.fond }}
    >
      <Image src={p.logo} alt="" width={52} height={52} className={`shrink-0 ${plateforme === "ticket" ? "max-md:self-start" : ""}`} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em]">
          {p.surtitre}
        </span>
        <span className="font-titre text-[28px] font-semibold leading-8">
          {p.nom}
        </span>
        <span className="text-[14px] leading-[22px]">{p.detail}</span>
      </div>
      <Image
        src="/images/accueil/icone-nouvel-onglet.svg"
        alt=""
        width={26}
        height={26}
        className={`shrink-0 ${plateforme === "ticket" ? "max-md:hidden" : ""}`}
      />
      {/* Phone, ticket card only: a full-width button instead of the small "new tab" icon. */}
      {plateforme === "ticket" && (
        <span className="relative hidden items-center justify-center rounded-xs bg-encre px-5.5 py-3 text-[17px] font-semibold leading-[27px] text-papier max-md:flex">
          Ouvrir un ticket
        </span>
      )}
      {/* Big logo, cropped by the card edge */}
      <Image
        src={p.logoFond}
        alt=""
        width={240}
        height={240}
        className="pointer-events-none absolute -right-[53px] top-1/2 -translate-y-1/2"
      />
    </a>
  );
}
