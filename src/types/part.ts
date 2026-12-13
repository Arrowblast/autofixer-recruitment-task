export type Specification = {
  label: string;
  value: string;
};

export type Part = {
  id: string;
  name: string;
  producer: string;
  year: number;
  specifications: Specification[];
};
