// The flame of a heat level, drawn with 5 px squares: "o" is the outline, "c" the bright core.
const dessin = [
  "....o.....",
  "....o.....",
  "...oo.....",
  "...ooo..o.",
  "..oooo..o.",
  "..ooooo.oo",
  ".ooocooooo",
  ".oooccoooo",
  ".ooccccooo",
  ".ooccccooo",
  "..oocccoo.",
  "...ooooo..",
];

const couleurs = {
  1: { contour: "#f2a31b", coeur: "#ffe066" },
  2: { contour: "#c4380f", coeur: "#f07a1a" },
  3: { contour: "#3b9de0", coeur: "#bdebff" },
} as const;

export default function FlammeChaleur({ niveau }: { niveau: 1 | 2 | 3 }) {
  const { contour, coeur } = couleurs[niveau];
  return (
    <div className="grid h-15 w-12.5 shrink-0 grid-cols-10 grid-rows-12" aria-hidden="true">
      {dessin.flatMap((ligne, y) =>
        [...ligne].map((case_, x) => (
          <span key={`${x}-${y}`} style={{ backgroundColor: case_ === "o" ? contour : case_ === "c" ? coeur : undefined }} />
        )),
      )}
    </div>
  );
}
