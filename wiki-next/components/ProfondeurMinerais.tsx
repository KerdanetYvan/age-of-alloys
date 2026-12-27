import Image from "next/image";

const Y_MIN = -64;
const Y_MAX = 128;
const REPERES = [-64, -32, 0, 32, 64, 96, 128];

// The tailwind classes are written in full so that they are found at build time.
const couleurs: Record<string, string> = {
  tin: "bg-etain",
  aluminum: "bg-aluminium",
  magnesium: "bg-magnesium",
  manganese: "bg-manganese",
};

export type MineraiProfondeur = { id: string, nom: string, icone: string, yMin: number, yMax: number };

// Position of a height on the chart, in percent of its width.
function pourcent(y: number): number {
  return ((y - Y_MIN) / (Y_MAX - Y_MIN)) * 100;
}

// One bar per ore, from its lowest to its highest height, on a common scale from -64 to 128.
export default function ProfondeurMinerais({ minerais }: { minerais: MineraiProfondeur[] }) {
  return (
    <>
    <ProfondeurVerticale minerais={minerais} />
    <div className="flex max-md:hidden" role="img" aria-label={minerais.map((m) => `${m.nom} : de ${m.yMin} à ${m.yMax}`).join(" ; ")}>
      <div className="flex shrink-0 flex-col">
        {minerais.map((m) => (
          <div key={m.id} className="flex h-11 items-center gap-2.5 pr-3 sm:w-47.5">
            <span className="text-[14px] font-semibold leading-5 sm:flex-1 sm:text-[17px] sm:leading-[27px]">{m.nom}</span>
            <Image src={m.icone} alt="" width={24} height={24} unoptimized className="hidden shrink-0 [image-rendering:pixelated] sm:block" />
          </div>
        ))}
        <span className="hidden pt-2.5 text-[12px] font-medium leading-4 text-texte-attenue sm:block">Hauteur (Y)</span>
      </div>

      <div className="relative min-w-0 flex-1">
        <div className="relative" style={{ height: minerais.length * 44 }}>
          {REPERES.map((y) => (
            <div key={y} className={`absolute inset-y-0 bg-trait ${y === 0 ? "w-0.5" : "w-px"}`} style={{ left: `${pourcent(y)}%` }} />
          ))}
          {minerais.map((m, index) => (
            <div
              key={m.id}
              className={`absolute h-6.5 rounded-sm border-2 border-contour ${couleurs[m.id] ?? "bg-trait"}`}
              style={{ top: index * 44 + 9, left: `${pourcent(m.yMin)}%`, width: `${pourcent(m.yMax) - pourcent(m.yMin)}%` }}
            />
          ))}
        </div>
        <div className="relative h-6 text-[12px] font-medium leading-4 text-texte-attenue">
          {REPERES.map((y) => (
            <span key={y} className="absolute top-2.5 -translate-x-1/2" style={{ left: `${pourcent(y)}%` }}>
              {y < 0 ? `−${-y}` : y}
            </span>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}

// Phone version (under 768px): the same chart turned upright, height going from 128 at the top to -64 at the bottom.
const PX_PAR_UNITE = 1.5;
const sommet = (y: number) => (Y_MAX - y) * PX_PAR_UNITE;

function ProfondeurVerticale({ minerais }: { minerais: MineraiProfondeur[] }) {
  const hauteur = (Y_MAX - Y_MIN) * PX_PAR_UNITE;
  return (
    <div className="flex flex-col gap-3 rounded-xl border-2 border-trait bg-surface px-3 py-5 md:hidden" role="img" aria-label={minerais.map((m) => `${m.nom} : de ${m.yMin} à ${m.yMax}`).join(" ; ")}>
      <div className="flex gap-2">
        <div className="relative w-9 shrink-0 text-[12px] font-medium leading-4 text-texte-attenue" style={{ height: hauteur }}>
          {REPERES.map((y) => (
            <span key={y} className="absolute right-0 -translate-y-1/2" style={{ top: sommet(y) }}>
              {y < 0 ? `−${-y}` : y}
            </span>
          ))}
        </div>
        <div className="relative min-w-0 flex-1" style={{ height: hauteur }}>
          {REPERES.map((y) => (
            <div key={y} className={`absolute inset-x-0 bg-trait ${y === 0 ? "h-0.5" : "h-px"}`} style={{ top: sommet(y) }} />
          ))}
          {minerais.map((m, index) => (
            <div
              key={m.id}
              className={`absolute w-10 -translate-x-1/2 rounded-sm border-2 border-contour ${couleurs[m.id] ?? "bg-trait"}`}
              style={{ left: `${((index + 0.5) / minerais.length) * 100}%`, top: sommet(m.yMax), height: (m.yMax - m.yMin) * PX_PAR_UNITE }}
            />
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <div className="w-9 shrink-0" />
        <div className="flex min-w-0 flex-1">
          {minerais.map((m) => (
            <span key={m.id} className="flex-1 text-center text-[11px] font-semibold leading-4">{m.nom}</span>
          ))}
        </div>
      </div>
      <span className="text-[12px] font-medium leading-4 text-texte-attenue">Hauteur (Y)</span>
    </div>
  );
}
