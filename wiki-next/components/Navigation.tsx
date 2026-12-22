import Image from "next/image";
import Link from "next/link";

const liens = [
  { id: "accueil", label: "ACCUEIL", href: "/" },
  { id: "demarrer", label: "DÉMARRER ▾", href: "/demarrer" },
  { id: "contenu", label: "CONTENU DU MOD ▾", href: "/contenu" },
  { id: "recettes", label: "RECETTES", href: "/recettes" },
  { id: "ressources", label: "RESSOURCES ▾", href: "/ressources" },
];

export default function Navigation({ courant }: { courant: "accueil" | "demarrer" | "contenu" | "recettes" | "ressources" | "none" }) {
  return (
    <nav className="h-19 border-b-3 border-contour bg-surface">
      <div className="mx-auto flex h-full max-w-7xl items-center gap-0.5 pl-(--nav-gauche,80px) pr-(--nav-droite,80px)">
      {liens.map((lien) => (
        <Link
          key={lien.id}
          href={lien.href}
          className="flex flex-col items-center gap-1 px-3 pb-0.5 pt-2"
        >
          <span className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte">
            {lien.label}
          </span>
          {/* Marker under the current page: a small flat rectangle */}
          <span className="flex h-2.25 w-2.5 items-end" aria-hidden="true">
            {courant === lien.id && <span className="h-1.25 w-2.5 bg-chaleur-3" />}
          </span>
        </Link>
      ))}

      <div className="flex-1" />

      <button
        type="button"
        className="flex items-center gap-2.5 rounded-[10px] border-2 border-contour bg-surface py-2 pl-3.5 pr-3 shadow-autocollant-petit"
      >
        <span className="font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte-attenue">
          VERSION
        </span>
        <span className="text-[17px] font-semibold leading-[27px] text-texte">
          v0.5.0
        </span>
        <span className="text-[14px] leading-[22px] text-cuivre">▾</span>
      </button>

      <div className="w-3" />

      <button
        type="button"
        aria-label="Réglages"
        className="flex size-11 items-center justify-center rounded-[10px] border-2 border-contour bg-surface shadow-autocollant-petit"
      >
        <Image src="/images/accueil/engrenage.svg" alt="" width={24} height={24} />
      </button>
      </div>
    </nav>
  );
}
