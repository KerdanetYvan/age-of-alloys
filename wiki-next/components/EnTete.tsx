"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import FondMagma from "./FondMagma";
import Logo from "./Logo";
import Navigation from "./Navigation";
import type { Onglet, VersionRef } from "@/lib/types";

const HAUTEUR_BANNIERE = 512;
const HAUTEUR_MENU = 76;

// Where the logo lands in the menu before sliding to its final spot, and its
// final spot (x positions measured from the left of the page container).
const LOGO_ATTERRISSAGE_X = 60;
const LOGO_FINAL_X = 28;
const TITRE_FINAL_X = 92;
// Width of the small "AGE OF ALLOYS" in the menu, and how far the visible part
// of the logo reaches to the right of its left edge.
const TITRE_LARGEUR = 147;
const LOGO_PORTEE = 46;
// How high the logo rises on its way (the top of the "bell").
const HAUTEUR_CLOCHE = 70;

function borner(x: number): number {
  return Math.min(1, Math.max(0, x));
}

function melanger(depart: number, arrivee: number, t: number): number {
  return depart + (arrivee - depart) * t;
}

// Smooth 0 -> 1 ramp between two progress values.
function lisser(de: number, a: number, x: number): number {
  const t = borner((x - de) / (a - de));
  return t * t * (3 - 2 * t);
}

// Everything that moves is computed here from the scroll position, then exposed
// as CSS variables. The page never re-renders while scrolling.
//
// Timeline (p = scroll / banner height):
//   0.00 - 0.15  texts and big title fade out
//   0.12 - 0.50  menu entries slide right to make room for the brand
//   0.08 - 0.50  logo goes left, high up in the banner (and shrinks)
//   0.40 - 0.62  logo comes down into the menu and lands
//   0.62 - 0.90  logo slides left, the small title comes out from behind it
function calculer(defilement: number): Record<string, string> {
  const p = borner(defilement / HAUTEUR_BANNIERE);
  const banniere = HAUTEUR_BANNIERE * (1 - p);

  const menu = lisser(0.12, 0.5, p);
  const vol = lisser(0.08, 0.62, p);
  const versLaGauche = lisser(0.08, 0.5, p);
  const descente = lisser(0.4, 0.62, p);
  const glissade = lisser(0.62, 0.9, p);

  // Horizontal and vertical moves have their own timing: left first, then down.
  const logoX = melanger(880, LOGO_ATTERRISSAGE_X, versLaGauche) - (LOGO_ATTERRISSAGE_X - LOGO_FINAL_X) * glissade;
  const logoY = melanger(96, banniere + 12, descente) - HAUTEUR_CLOCHE * Math.sin(Math.PI * vol);
  const logoTaille = melanger(320, 52, vol);

  // The title starts fully hidden behind the logo, then slides to the right.
  const titreDepart = LOGO_ATTERRISSAGE_X + LOGO_PORTEE - TITRE_LARGEUR - 4;
  const titreX = melanger(titreDepart, TITRE_FINAL_X, glissade);
  const titreCoupe = Math.max(0, logoX + LOGO_PORTEE - titreX);

  return {
    "--banniere": `${banniere}px`,
    "--nav-gauche": `${melanger(80, 270, menu)}px`,
    "--nav-droite": `${melanger(80, 28, menu)}px`,

    "--texte-opacite": `${1 - borner(p / 0.15)}`,

    "--logo-x": `${logoX}px`,
    "--logo-y": `${logoY}px`,
    "--logo-echelle-grand": `${logoTaille / 320}`,
    "--logo-echelle-petit": `${logoTaille / 40}`,
    "--logo-opacite-grand": `${1 - lisser(0.92, 1, vol)}`,
    "--logo-opacite-petit": `${lisser(0.7, 0.95, vol)}`,

    "--titre-x": `${titreX}px`,
    "--titre-y": `${banniere + 22}px`,
    "--titre-coupe": `${titreCoupe}px`,
  };
}

// Banner of the home page under 768px: the lava background, the title and the logo, in the page flow.
function HeroMobile() {
  return (
    <div className="relative flex h-114.5 flex-col items-center gap-7 overflow-hidden bg-surface px-5 pt-10 md:hidden">
      <div className="absolute inset-x-0 bottom-0 top-0">
        <FondMagma />
      </div>
      <div className="relative flex w-full flex-col gap-3.5 text-papier">
        <h1 className="font-titre text-[56px] font-bold leading-14 tracking-[0.01em]">AGE OF ALLOYS</h1>
        <p className="font-titre text-[22px] font-semibold leading-7">
          The best of <span className="text-chaleur-5">every metal</span>
        </p>
        <p className="leading-6.5">
          Quatre nouveaux métaux, une fonderie et des alliages qui changent ta
          façon de miner, de te battre et de t&apos;équiper.
        </p>
      </div>
      <div className="relative size-40 shrink-0">
        <div className="origin-top-left scale-50">
          <Logo taille="grand" />
        </div>
      </div>
    </div>
  );
}

// `compact`: the header of the inner pages, without the big banner (the menu and the small brand only).
export default function EnTete({ courant, versions, compact = false }: { courant: Onglet, versions: VersionRef[], compact?: boolean }) {
  const racineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const racine = racineRef.current;
    if (!racine || compact) return;

    const appliquer = () => {
      for (const [nom, valeur] of Object.entries(calculer(window.scrollY))) {
        racine.style.setProperty(nom, valeur);
      }
    };

    appliquer();
    window.addEventListener("scroll", appliquer, { passive: true });
    return () => window.removeEventListener("scroll", appliquer);
  }, [compact]);

  return (
    // Keeps the room the banner + menu take at the top of the page, so the content
    // below starts at the right place while the real header is fixed.
    // Under 768px the header is not fixed: the hero scrolls away and the menu bar sticks to the top of the
    // page, so this box disappears from the layout (display: contents) and its children join the page flow.
    <div className="max-md:contents" style={{ height: (compact ? 0 : HAUTEUR_BANNIERE) + HAUTEUR_MENU }}>
      {!compact && <HeroMobile />}
      <div
        ref={racineRef}
        className="fixed inset-x-0 top-0 z-50 max-md:sticky"
        // A compact header is the scrolled state of the home page: no banner, logo already in the menu.
        style={calculer(compact ? HAUTEUR_BANNIERE : 0) as CSSProperties}
      >
        <div
          className="relative overflow-hidden bg-surface max-md:hidden"
          style={{ height: "var(--banniere)" }}
        >
          {/* Drawn at full height and anchored to the bottom: the banner only
              reveals its lower part while it gets squashed. */}
          <div className="absolute inset-x-0 bottom-0" style={{ height: HAUTEUR_BANNIERE }}>
            <FondMagma />
          </div>
        </div>

        <Navigation courant={courant} versions={versions} />

        <div className="pointer-events-none absolute inset-0 max-md:hidden">
          <div className="relative mx-auto h-full max-w-7xl">
            {/* Banner texts: they stay in place and simply fade out. */}
            {!compact && (<>
            <h1
              className="absolute left-20 top-37 font-titre text-[104px] font-bold leading-24 tracking-[0.01em] text-papier"
              style={{ opacity: "var(--texte-opacite)" }}
            >
              AGE OF ALLOYS
            </h1>
            <p
              className="absolute left-20 top-65.5 font-titre text-[28px] font-semibold leading-8 text-papier"
              style={{ opacity: "var(--texte-opacite)" }}
            >
              The best of <span className="text-chaleur-5">every metal</span>
            </p>
            <p
              className="absolute left-20 top-78 w-188 text-papier"
              style={{ opacity: "var(--texte-opacite)" }}
            >
              Quatre nouveaux métaux, une fonderie et des alliages qui changent ta
              façon de miner, de te battre et de t&apos;équiper.
            </p>
            </>)}

            {/* Small title of the menu: it comes out from behind the logo, the
                part still hidden by the logo is cut off. */}
            <span
              aria-hidden="true"
              className="absolute whitespace-nowrap font-titre text-[28px] max-sm:hidden font-semibold leading-8 text-texte"
              style={{
                left: "var(--titre-x)",
                top: "var(--titre-y)",
                clipPath: "inset(0 0 0 var(--titre-coupe))",
              }}
            >
              AGE OF ALLOYS
            </span>

            {/* Logo: the big drawing fades into the small one, which has a
                thicker outline that reads better at menu size. */}
            <div
              className="absolute origin-top-left"
              style={{
                left: "var(--logo-x)",
                top: "var(--logo-y)",
                transform: "scale(var(--logo-echelle-grand))",
                opacity: "var(--logo-opacite-grand)",
              }}
            >
              <Logo taille="grand" />
            </div>
            <div
              className="absolute origin-top-left"
              style={{
                left: "var(--logo-x)",
                top: "var(--logo-y)",
                transform: "scale(var(--logo-echelle-petit))",
                opacity: "var(--logo-opacite-petit)",
              }}
            >
              <Logo taille="petit" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
