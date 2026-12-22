export default function Bouton({ kind = "primary", label }: { kind?: "primary" | "secondary", label: string }) {
  const isSecondary = kind === "secondary";

  return (
    <button
      type="button"
      className={`flex items-center justify-center rounded-[2px] px-[22px] py-3 text-[17px] font-semibold leading-[27px] ${
        isSecondary
          ? "border border-cuivre text-cuivre"
          : "bg-braise text-contour"
      }`}
    >
      {label}
    </button>
  );
}
