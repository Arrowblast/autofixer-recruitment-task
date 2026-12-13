import type { Part } from '@/types/part';

export function specValue(part: Part, label: string) {
  return part.specifications.find((specification) => specification.label === label)?.value ?? '—';
}

export function parseSpecNumber(value: string) {
  const match = value.replace(',', '.').match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
}
