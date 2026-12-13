import { specificationLabelsByCategory, type PartCategory } from '@/data/categories';
import { getPartImage } from '@/data/part-images';
import parts from '@/data/parts.json';
import type { Part } from '@/types/part';

function isCategory(value: string): value is PartCategory {
  return Object.prototype.hasOwnProperty.call(specificationLabelsByCategory, value);
}

function assertPart(part: Part) {
  if (!isCategory(part.category)) {
    throw new Error(`${part.id} has unknown category "${part.category}"`);
  }

  const expected = specificationLabelsByCategory[part.category];
  const labels = part.specifications.map((specification) => specification.label);
  if (labels.join('\0') !== expected.join('\0')) {
    throw new Error(
      `${part.id} specifications must match ${part.category}: ${expected.join(', ')}`,
    );
  }

  if (!getPartImage(part.image)) {
    throw new Error(`${part.id} is missing image "${part.image}"`);
  }

  if (!part.description.trim()) {
    throw new Error(`${part.id} is missing a description`);
  }
}

export const catalog = (parts as Part[]).map((part) => {
  assertPart(part);
  return part;
});

export function getPart(id: string) {
  return catalog.find((part) => part.id === id);
}

export function getPartsByCategory(category: PartCategory) {
  return catalog.filter((part) => part.category === category);
}
