"use client";

import { useEffect, useRef } from "react";

// Pixel-art lava background, drawn at runtime so it fits any width without
// stretching: cells keep a fixed size and the hot cracks stay on the edges.

// Square cells, like Minecraft pixels.
const TAILLE_CASE = 16;

const TEINTES_SOMBRES = ["#191716", "#1a1817", "#1f1c1b", "#242120"];
const FOND = "#1c1a19";
const ROUGE_SOMBRE = "#5a2410";
const ROUGE = "#c4491a";
const JAUNE = "#ffb23a";
const CUIVRE = "#c8803c";

// Deterministic pseudo-random number in [0, 1) for a given cell, so the
// drawing is identical on every render and does not flicker on resize.
// (The pattern differs from the Figma one: same style, different draw.)
function alea(x: number, y: number, graine: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(graine, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

// Probability that a cell is hot: high near the left/right edges, the bottom
// and the very top row, low in the middle where the text sits.
function chaleur(col: number, ligne: number, colonnes: number, lignes: number): number {
  const distanceCote = Math.min(col, colonnes - 1 - col);
  const distanceBas = lignes - 1 - ligne;
  const cote = 0.55 * Math.exp(-distanceCote / 4.4);
  const bas = Math.exp(-distanceBas / 2.2);
  const haut = 0.8 * Math.exp(-ligne / 1);
  return 1 - (1 - 0.01) * (1 - cote) * (1 - bas) * (1 - haut);
}

function dessiner(canvas: HTMLCanvasElement, largeur: number, hauteur: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(largeur * ratio);
  canvas.height = Math.round(hauteur * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  ctx.fillStyle = FOND;
  ctx.fillRect(0, 0, largeur, hauteur);

  // Snap each cell to whole device pixels: two neighbours then share the exact
  // same edge, so the browser never blends them and no thin seam shows up.
  const carre = (x: number, y: number, couleur: string) => {
    const gauche = Math.round(x * ratio);
    const droite = Math.round((x + TAILLE_CASE) * ratio);
    const haut = Math.round(y * ratio);
    const bas = Math.round((y + TAILLE_CASE) * ratio);
    ctx.fillStyle = couleur;
    ctx.fillRect(gauche / ratio, haut / ratio, (droite - gauche) / ratio, (bas - haut) / ratio);
  };

  const colonnes = Math.ceil(largeur / TAILLE_CASE);
  const lignes = Math.ceil(hauteur / TAILLE_CASE);
  // Centre the grid so partial cells are cut equally on both sides.
  const decalage = (largeur - colonnes * TAILLE_CASE) / 2;

  for (let ligne = 0; ligne < lignes; ligne++) {
    for (let col = 0; col < colonnes; col++) {
      // Identify cells from the nearest side, so resizing keeps each edge stable.
      const cote = col <= colonnes - 1 - col ? 0 : 1;
      const k = cote === 0 ? col : colonnes - 1 - col;

      const x = decalage + col * TAILLE_CASE;
      const y = ligne * TAILLE_CASE;

      const teinte = Math.floor(alea(k, ligne, cote) * TEINTES_SOMBRES.length);
      carre(x, y, TEINTES_SOMBRES[teinte]);

      // A coarse 3x3 random factor groups hot cells into patches instead of dust.
      const amas = 0.3 + 1.4 * alea(Math.floor(k / 3), Math.floor(ligne / 3), cote + 8);
      const p = Math.min(1, chaleur(col, ligne, colonnes, lignes) * amas);
      if (alea(k, ligne, cote + 2) < p) {
        const tirage = alea(k, ligne, cote + 4);
        const seuilJaune = 0.04 + 0.22 * p;
        const seuilRouge = seuilJaune + 0.38;
        carre(x, y, tirage < seuilJaune ? JAUNE : tirage < seuilRouge ? ROUGE : ROUGE_SOMBRE);
      }
    }
  }

  // Soft orange glow in the middle (ellipse 420 x 336 around the centre).
  ctx.save();
  ctx.translate(largeur / 2, 200);
  ctx.scale(420, 336);
  const lueur = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  lueur.addColorStop(0, "rgba(232, 99, 31, 0.22)");
  lueur.addColorStop(1, "rgba(232, 99, 31, 0)");
  ctx.fillStyle = lueur;
  ctx.fillRect(-largeur / 2 / 420, -200 / 336, largeur / 420, hauteur / 336);
  ctx.restore();

  // Thin copper line along the bottom edge.
  ctx.fillStyle = CUIVRE;
  ctx.fillRect(0, hauteur - 3.2, largeur, 3.2);
}

export default function FondMagma() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const redessiner = () =>
      dessiner(canvas, parent.clientWidth, parent.clientHeight);
    redessiner();

    const observateur = new ResizeObserver(redessiner);
    observateur.observe(parent);
    return () => observateur.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full bg-[#1c1a19]"
    />
  );
}
