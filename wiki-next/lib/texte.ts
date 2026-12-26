// "Lingot de cuivre" -> "3 lingots de cuivre": only the first word takes the plural.
export function groupe(nom: string, nombre: number): string {
  const [premier, ...reste] = nom.toLowerCase().split(" ");
  return `${nombre} ${[nombre > 1 ? `${premier}s` : premier, ...reste].join(" ")}`;
}

// 200 ticks -> "10 s": a second is 20 ticks.
export function secondes(ticks: number): string {
  return `${ticks / 20} s`;
}
