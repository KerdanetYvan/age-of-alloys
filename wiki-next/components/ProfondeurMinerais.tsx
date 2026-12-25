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
    <div className="flex" role="img" aria-label={minerais.map((m) => `${m.nom} : de ${m.yMin} à ${m.yMax}`).join(" ; ")}>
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
  );
}
