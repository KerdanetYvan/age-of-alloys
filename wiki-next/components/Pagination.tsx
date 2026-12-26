import Image from "next/image";

// The numbers to show: the first and the last page, the current one and its neighbours, "…" for the gaps.
function numeros(page: number, total: number): (number | "…")[] {
  const voulus = [...new Set([1, page - 1, page, page + 1, total])].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  return voulus.flatMap((n, i) => (i > 0 && n - voulus[i - 1] > 1 ? ["…" as const, n] : [n]));
}

export default function Pagination({ page, total, onChange }: { page: number, total: number, onChange: (page: number) => void }) {
  if (total <= 1) return null;
  const chevron = "flex size-8 items-center justify-center rounded-lg disabled:opacity-30 enabled:cursor-pointer enabled:hover:bg-trait";
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-3">
      <button type="button" aria-label="Page précédente" disabled={page === 1} onClick={() => onChange(page - 1)} className={chevron}>
        <Image src="/images/icones/page-precedente.svg" alt="" width={16} height={16} unoptimized />
      </button>
      {numeros(page, total).map((n, i) =>
        n === "…" ? (
          <span key={`trou-${i}`} className="px-2 py-1 text-[17px] font-semibold leading-[27px] text-texte-attenue">…</span>
        ) : (
          <button
            key={n}
            type="button"
            aria-label={`Page ${n}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onChange(n)}
            className={`flex cursor-pointer flex-col items-center gap-1.5 px-2 py-1 text-[17px] font-semibold leading-[27px] ${n === page ? "" : "text-texte-attenue hover:text-texte"}`}
          >
            {n}
            <span className={`h-[3px] w-5 ${n === page ? "bg-cuivre" : ""}`} />
          </button>
        ),
      )}
      <button type="button" aria-label="Page suivante" disabled={page === total} onClick={() => onChange(page + 1)} className={chevron}>
        <Image src="/images/icones/page-suivante.svg" alt="" width={16} height={16} unoptimized />
      </button>
    </nav>
  );
}
