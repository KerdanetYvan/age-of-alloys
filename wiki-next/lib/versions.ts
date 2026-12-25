// Compare two version numbers like "0.10.0" and "0.9.0", part by part as numbers.
// Comparing them as text would put "0.10.0" before "0.9.0".
// Returns a negative number if a < b, 0 if they are equal, a positive number if a > b.
export function compareVersions(a: string, b: string): number {
  const partsA = a.split(".").map(Number);
  const partsB = b.split(".").map(Number);
  const length = Math.max(partsA.length, partsB.length);

  for (let i = 0; i < length; i++) {
    const difference = (partsA[i] ?? 0) - (partsB[i] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}
