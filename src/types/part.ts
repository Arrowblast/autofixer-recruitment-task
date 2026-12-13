import type { PartCategory } from '@/data/categories';

export type Specification = {
  label: string;
  value: string;
};

export type Part = {
  id: string;
  name: string;
  producer: string;
  year: number;
  category: PartCategory;
  image: string;
  description: string;
  specifications: Specification[];
};
