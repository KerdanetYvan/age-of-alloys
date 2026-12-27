"use client";

import LienVersion from "./LienVersion";
import { useCallback, useRef, useState } from "react";
import { sections } from "@/lib/navigation";
import type { MenuOuvert, Onglet, VersionRef } from "@/lib/types";
import { useFermerAuClicExterieur } from "@/lib/useFermerAuClicExterieur";
import { useDeroulement } from "@/lib/useDeroulement";
import MenuDeroulant from "./MenuDeroulant";
import ReglagesPanneau from "./ReglagesPanneau";
import SelecteurVersion from "./SelecteurVersion";
import IconeMasque from "./IconeMasque";

const classeEtiquette = "font-rustre text-[14px] font-bold leading-4 tracking-[0.06em] text-texte";

// Marker under the current tab: a small flat rectangle.
function Marqueur({ visible }: { visible: boolean }) {
  return (
    <span className="flex h-2.25 w-2.5 items-end" aria-hidden="true">
      {visible && <span className="h-1.25 w-2.5 bg-chaleur-3" />}
    </span>
  );
}

// The burger menu of the phone: same box as the dropdowns of the header, all the links at once, no scroll.
function MenuBurger({ fermer }: { fermer: () => void }) {
  const listeRef = useRef<HTMLDivElement>(null);
  useDeroulement(listeRef, true, (liste) => liste.offsetWidth * 0.55);

  return (
    <div ref={listeRef} className="w-[calc(100vw-2rem)] max-w-70 rounded-xl border-3 border-contour bg-surface shadow-autocollant">
      <div className="flex w-[calc(100vw-2rem-6px)] max-w-68.5 flex-col gap-3 px-3 py-3.5">
        {sections.map((section) => (
          <div key={section.id} className="flex flex-col gap-0.5">
            <LienVersion href={section.href} onClick={fermer} className={`block px-3 py-1 ${classeEtiquette}`}>
              {section.label}
            </LienVersion>
            {section.liens?.map((lien) => (
              <LienVersion
                key={lien.href}
                href={lien.href}
                onClick={fermer}
                className="block whitespace-nowrap rounded-lg px-6 py-1.5 text-[17px] font-semibold leading-[27px] text-texte hover:bg-chaleur-5 hover:text-encre focus-visible:bg-chaleur-5 focus-visible:text-encre"
              >
                {lien.label}
              </LienVersion>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Navigation({ courant, versions }: { courant: Onglet, versions: VersionRef[] }) {
  // A single variable for the whole header: opening a menu closes the others.
  const [menuOuvert, setMenuOuvert] = useState<MenuOuvert>(null);
  const racineRef = useRef<HTMLElement>(null);
  // How the pointer touched the last tab: a mouse opens the menu on hover, so its click must not close it again.
  const dernierPointeur = useRef("mouse");

  const fermer = useCallback(() => setMenuOuvert(null), []);
  useFermerAuClicExterieur(racineRef, menuOuvert !== null, fermer);

  const basculer = (menu: Exclude<MenuOuvert, null>) => setMenuOuvert(menuOuvert === menu ? null : menu);

  return (
    <nav ref={racineRef} className="relative h-19 border-b-3 border-contour bg-surface max-md:h-16">
      <div className="mx-auto flex h-full max-w-7xl items-center gap-0.5 pl-(--nav-gauche,80px) pr-(--nav-droite,80px) max-lg:pl-24 max-lg:pr-4 max-md:gap-3 max-md:pl-4">
        {sections.map((section) => {
          const liens = section.liens;
          const marqueur = courant === section.id;

          if (!liens) {
            return (
              <LienVersion key={section.id} href={section.href} className="flex flex-col items-center gap-1 px-3 pb-0.5 pt-2 max-lg:hidden">
                <span className={classeEtiquette}>{section.label}</span>
                <Marqueur visible={marqueur} />
              </LienVersion>
            );
          }

          const menu = section.id as Exclude<MenuOuvert, null>;
          const ouvert = menuOuvert === menu;
          return (
            <div
              key={section.id}
              className="relative flex self-stretch items-center max-lg:hidden"
              onPointerEnter={(e) => e.pointerType === "mouse" && setMenuOuvert(menu)}
              onPointerLeave={(e) => e.pointerType === "mouse" && ouvert && setMenuOuvert(null)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={ouvert}
                onPointerDown={(e) => (dernierPointeur.current = e.pointerType)}
                onClick={() => (dernierPointeur.current === "mouse" ? setMenuOuvert(menu) : basculer(menu))}
                className="flex flex-col items-center gap-1 px-3 pb-0.5 pt-2"
              >
                <span className={classeEtiquette}>{section.label} ▾</span>
                <Marqueur visible={marqueur} />
              </button>
              {ouvert && (
                <div className="absolute left-0 top-full z-10 pt-1.5">
                  <MenuDeroulant liens={liens} surChoix={fermer} />
                </div>
              )}
            </div>
          );
        })}

        <div className="flex-1" />

        <SelecteurVersion
          versions={versions}
          ouvert={menuOuvert === "version"}
          surChangement={(ouvert) => setMenuOuvert(ouvert ? "version" : null)}
        />

        <div className="w-3 max-md:hidden" />

        <div className="relative">
          <button
            type="button"
            aria-label="Réglages"
            aria-haspopup="dialog"
            aria-expanded={menuOuvert === "reglages"}
            onClick={() => basculer("reglages")}
            className="flex size-11 items-center justify-center rounded-[10px] border-2 border-contour bg-surface shadow-autocollant-petit"
          >
            <IconeMasque src="/images/accueil/engrenage.svg" taille={24} />
          </button>
          {menuOuvert === "reglages" && (
            <div className="absolute right-0 top-full z-10 mt-2">
              <ReglagesPanneau />
            </div>
          )}
        </div>

        {/* Under 1024px the tabs do not fit: they move into a burger menu. */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={menuOuvert === "mobile"}
          onClick={() => basculer("mobile")}
          className="ml-3 flex size-11 flex-col items-center justify-center gap-1.25 rounded-[10px] border-2 border-contour bg-surface shadow-autocollant-petit max-md:order-first max-md:ml-0 lg:hidden"
        >
          <span className="h-0.5 w-5 bg-texte max-md:h-0.75 max-md:w-5.5 max-md:rounded-xs" />
          <span className="h-0.5 w-5 bg-texte max-md:h-0.75 max-md:w-5.5 max-md:rounded-xs" />
          <span className="h-0.5 w-5 bg-texte max-md:h-0.75 max-md:w-5.5 max-md:rounded-xs" />
        </button>
      </div>

      {menuOuvert === "mobile" && (
        <div className="absolute left-4 top-full z-10 mt-2 md:hidden">
          <MenuBurger fermer={fermer} />
        </div>
      )}
      {menuOuvert === "mobile" && (
        <div className="absolute inset-x-0 top-full z-10 max-md:hidden max-h-[70dvh] overflow-y-auto border-b-3 border-contour bg-surface px-4 py-3 lg:hidden">
          {sections.map((section) => (
            <div key={section.id} className="py-1.5">
              <LienVersion href={section.href} onClick={fermer} className={`block px-3 py-1.5 ${classeEtiquette}`}>
                {section.label}
              </LienVersion>
              {section.liens?.map((lien) => (
                <LienVersion
                  key={lien.href}
                  href={lien.href}
                  onClick={fermer}
                  className="block rounded-lg px-6 py-2 text-[17px] font-semibold leading-[27px] text-texte hover:bg-chaleur-5"
                >
                  {lien.label}
                </LienVersion>
              ))}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}
