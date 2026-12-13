import type { Part } from '@/types/part';

export function specValue(part: Part, label: string) {
  return part.specifications.find((specification) => specification.label === label)?.value ?? '—';
}

export function parseSpecNumber(value: string) {
  const match = value.replace(',', '.').match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
}

export function isNumericSpecValue(value: string) {
  return /^-?\d+(?:[.,]\d+)?(?:\s*[a-zA-Z%°µ]+)?$/.test(value.trim());
}
