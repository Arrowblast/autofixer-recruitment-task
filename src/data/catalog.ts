import parts from '@/data/parts.json';
import type { Part } from '@/types/part';

export const catalog = parts as Part[];

export function getPart(id: string) {
  return catalog.find((part) => part.id === id);
}
