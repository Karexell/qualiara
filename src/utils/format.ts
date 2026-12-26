export function countWords(text: string): number {
  const cleaned = text.replace(/```[\s\S]*?```/g, ' ').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function readingTime(words: number): number {
  return Math.max(1, Math.round(words / 220));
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
