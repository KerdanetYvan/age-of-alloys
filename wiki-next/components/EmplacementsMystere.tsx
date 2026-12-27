import Image from "next/image";

// One discovered slot (bronze ingot) followed by four "?" slots.
export default function EmplacementsMystere() {
  return (
    <div className="flex max-w-full shrink-0 gap-3.5 max-lg:flex-wrap max-md:w-full max-md:flex-nowrap max-md:justify-between max-md:gap-2" aria-hidden="true">
      <div className="flex size-22 items-center justify-center rounded-xl max-md:size-15.5 border-3 border-contour bg-surface">
        <Image src="/images/demarrer/icone-lingot-bronze.png" alt="" width={56} height={56} unoptimized className="[image-rendering:pixelated] max-md:size-10" />
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex size-22 items-center justify-center rounded-xl max-md:size-15.5 border-2 border-dashed border-trait font-titre text-[40px] font-bold leading-11 max-md:text-[26px] max-md:leading-8 text-texte-attenue">
          ?
        </div>
      ))}
    </div>
  );
}
