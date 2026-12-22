export default function Chip({ heat, label }: { heat: "1" | "2" | "3" | "none", label: string }) {
  const colors = {
    "1": "bg-chaleur-5 border-contour text-contour",
    "2": "bg-chaleur-4 border-contour text-contour",
    "3": "bg-chaleur-bleu border-contour text-contour",
    none: "bg-fond border-trait text-texte",
  };

  return (
    <span
      className={`inline-flex items-center rounded-[6px] border-2 px-2 py-[2px] text-[14px] leading-[22px] ${colors[heat]}`}
    >
      {label}
    </span>
  );
}
