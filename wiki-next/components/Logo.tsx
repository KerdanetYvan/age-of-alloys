import Image from "next/image";

// Same drawing at two sizes: the circle background has a different stroke in each.
const tailles = {
  grand: {
    boite: 320,
    symbole: 256,
    decalage: 32,
    fond: "fond-320",
    insetContour: "inset-[19.78%]",
    margeContour: "inset-[-1.29%]",
    masque: { position: "155.801px 155.8px", taille: "188.4px 188.4px" },
  },
  petit: {
    boite: 40,
    symbole: 32,
    decalage: 4,
    fond: "fond-40",
    insetContour: "inset-[20.25%]",
    margeContour: "inset-[-2.1%]",
    masque: { position: "19.85px 19.85px", taille: "22.801px 22.8px" },
  },
};

export default function Logo({ taille = "grand" }: { taille?: "petit" | "grand"}) {
  const t = tailles[taille];
  const dossier = "/images/accueil/logo";

  return (
    <div
      className="relative shrink-0"
      style={{ width: t.boite, height: t.boite }}
      aria-hidden="true"
    >
      <div className={`absolute ${t.insetContour}`}>
        <div className={`absolute ${t.margeContour}`}>
          <Image src={`${dossier}/${t.fond}-contour.svg`} alt="" fill unoptimized />
        </div>
      </div>
      {/* Sunburst rays: 1.56x the logo box, clipped to a circle by the mask */}
      <div
        className="absolute inset-[-28.13%]"
        style={{
          maskImage: `url("${dossier}/${t.fond}-masque.svg")`,
          maskMode: "alpha",
          maskRepeat: "no-repeat",
          maskPosition: t.masque.position,
          maskSize: t.masque.taille,
          maskClip: "no-clip",
          maskComposite: "intersect",
        }}
      >
        <Image src={`${dossier}/${t.fond}-reflet.svg`} alt="" fill unoptimized />
      </div>
      <div className={`absolute ${t.insetContour}`}>
        <div className={`absolute ${t.margeContour}`}>
          <Image src={`${dossier}/${t.fond}-trait.svg`} alt="" fill unoptimized />
        </div>
      </div>
      <Image
        src={`${dossier}/symbole-${t.symbole}.svg`}
        alt=""
        width={t.symbole}
        height={t.symbole}
        className="absolute"
        style={{ left: t.decalage, top: t.decalage }}
      />
    </div>
  );
}
