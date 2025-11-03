export const ROUND_LENGTHS = [1200, 1400, 1600, 1800, 2000, 2200];

export const COLORS = [
  '#e11d48',
  '#2563eb',
  '#059669',
  '#f59e0b',
  '#7c3aed',
  '#ef4444',
  '#10b981',
  '#3b82f6',
  '#f97316',
  '#8b5cf6',
  '#22c55e',
  '#06b6d4',
  '#84cc16',
  '#d946ef',
  '#fca5a5',
  '#60a5fa',
  '#34d399',
  '#fbbf24',
  '#a78bfa',
  '#f472b6',
];

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickN<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const result: T[] = [];
  while (result.length < n && copy.length) {
    const idx = randomInt(0, copy.length - 1);
    result.push(copy.splice(idx, 1)[0]!);
  }
  return result;
}
