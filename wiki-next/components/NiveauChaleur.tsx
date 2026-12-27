import Image from "next/image";
import FlammeChaleur from "./FlammeChaleur";

// One heat level: the flame, the condition on the fuel and some examples.
export default function NiveauChaleur({ niveau, condition, exemples, texte }: { niveau: 1 | 2 | 3, condition: string, exemples: string[], texte: string }) {
  return (
    <div className="flex flex-col gap-4 border-b border-trait py-5 md:flex-row md:items-center md:gap-8">
      <div className="flex items-center gap-8 md:w-118 md:shrink-0">
        <FlammeChaleur niveau={niveau} />
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-[17px] font-semibold leading-[27px]">Chaleur {niveau}</p>
          <p className="text-[14px] leading-[22px] text-texte-attenue">{condition}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 max-md:flex-col max-md:text-center">
        <div className="contents max-md:flex max-md:flex-wrap max-md:justify-center max-md:gap-2.5">
        {exemples.map((image) => (
          <Image key={image} src={image} alt="" width={36} height={36} unoptimized className="size-9 [image-rendering:pixelated]" />
        ))}
        </div>
        <p className="text-[14px] leading-[22px] text-texte-attenue">{texte}</p>
      </div>
    </div>
  );
}
