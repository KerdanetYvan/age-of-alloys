import Image from "next/image";
import JaugeDeChaleur from "./JaugeDeChaleur";

export default function BlocPresentation({
  titre,
  texte,
  image,
  largeur,
  hauteur,
  imageAGauche,
  fondu,
}: {
    titre: string,
    texte: string,
    image: string,
    largeur: number,
    hauteur: number,
    imageAGauche: boolean,
    fondu: boolean
}) {
  const imageClasses = fondu
    ? "relative overflow-hidden"
    : "relative overflow-hidden rounded-[20px] border-4 border-contour shadow-autocollant";

  return (
    <div
      className={`flex gap-14 max-md:h-auto! max-md:flex-col max-md:gap-6 ${imageAGauche ? "" : "flex-row-reverse justify-between"}`}
      style={{ height: hauteur }}
    >
      <div className={`${imageClasses} max-md:h-auto! max-md:w-full!`} style={{ width: largeur, height: hauteur, aspectRatio: `${largeur} / ${hauteur}` }}>
        <Image src={image} alt="" fill sizes={`${largeur}px`} className="object-cover" />
        {fondu && (
          <div className="absolute left-0 top-0 h-full w-[166px] bg-linear-to-r from-fond to-transparent" />
        )}
      </div>
      <div className={`flex flex-col items-start gap-4 pt-2 max-md:w-full ${imageAGauche ? "w-130" : "w-110"}`}>
        <h2 className="font-titre text-[40px] font-bold leading-11 max-md:text-[32px] max-md:leading-9">{titre}</h2>
        <JaugeDeChaleur />
        <p>{texte}</p>
      </div>
    </div>
  );
}
