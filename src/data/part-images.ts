import type { ImageSource } from 'expo-image';

const partImages = {
  'bosch-0986-ab-1234.jpg': require('@/assets/parts/bosch-0986-ab-1234.jpg'),
  'brembo-09-a758-11.jpg': require('@/assets/parts/brembo-09-a758-11.jpg'),
  'mann-w-712-83.jpg': require('@/assets/parts/mann-w-712-83.jpg'),
  'mahle-lx-2036.jpg': require('@/assets/parts/mahle-lx-2036.jpg'),
  'mann-cuk-26009.jpg': require('@/assets/parts/mann-cuk-26009.jpg'),
  'ngk-ilzkr7b-11s.jpg': require('@/assets/parts/ngk-ilzkr7b-11s.jpg'),
  'valeo-440348.jpg': require('@/assets/parts/valeo-440348.jpg'),
  'bosch-0001108211.jpg': require('@/assets/parts/bosch-0001108211.jpg'),
  'gates-wp0123.jpg': require('@/assets/parts/gates-wp0123.jpg'),
  'continental-ct1139k1.jpg': require('@/assets/parts/continental-ct1139k1.jpg'),
  'sachs-315-870.jpg': require('@/assets/parts/sachs-315-870.jpg'),
  'skf-vkba-3643.jpg': require('@/assets/parts/skf-vkba-3643.jpg'),
  'sachs-3000-951-751.jpg': require('@/assets/parts/sachs-3000-951-751.jpg'),
  'bosch-0258986602.jpg': require('@/assets/parts/bosch-0258986602.jpg'),
  'nissens-65270.jpg': require('@/assets/parts/nissens-65270.jpg'),
  'varta-580-406-074.jpg': require('@/assets/parts/varta-580-406-074.jpg'),
  'bosch-3397007321.jpg': require('@/assets/parts/bosch-3397007321.jpg'),
  'delphi-fg1080-12b1.jpg': require('@/assets/parts/delphi-fg1080-12b1.jpg'),
  'lesjofors-4027601.jpg': require('@/assets/parts/lesjofors-4027601.jpg'),
  'ngk-y-8001as.jpg': require('@/assets/parts/ngk-y-8001as.jpg'),
} as const satisfies Record<string, ImageSource>;

export type PartImageName = keyof typeof partImages;

export function getPartImage(image: string) {
  return partImages[image as PartImageName];
}
