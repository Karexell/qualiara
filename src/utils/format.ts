export function countWords(text: string): number {
  const cleaned = text.replace(/```[\s\S]*?```/g, ' ').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function readingTime(words: number): number {
  return Math.max(1, Math.round(words / 220));
}

const ROMAN_NUMERALS: readonly [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

/**
 * Convert a positive integer used for counting or enumeration into uppercase
 * Roman numerals (e.g. 1 → "I", 4 → "IV", 12 → "XII").
 */
export function toRoman(value: number): string {
  const n = Math.floor(value);
  if (!Number.isFinite(n) || n <= 0) return '0';
  let remaining = n;
  let result = '';
  for (const [numeral, symbol] of ROMAN_NUMERALS) {
    while (remaining >= numeral) {
      result += symbol;
      remaining -= numeral;
    }
  }
  return result;
}

const ROMAN_VALUES: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

/**
 * Convert an archive identifier such as "R-IV" or "E-II" into its numeric
 * sequence order so Roman numerals sort numerically instead of alphabetically.
 */
export function parseIdOrder(qualId: string): number {
  const part = qualId.split('-').pop()?.toUpperCase() ?? '';
  let total = 0;
  for (let i = 0; i < part.length; i += 1) {
    const curr = ROMAN_VALUES[part[i]] ?? 0;
    const next = ROMAN_VALUES[part[i + 1]] ?? 0;
    total += curr < next ? -curr : curr;
  }
  return total;
}

const formatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export function formatDate(date: Date): string {
  return formatter.format(date);
}

const shortFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
});

export function formatDateShort(date: Date): string {
  return shortFormatter.format(date);
}
