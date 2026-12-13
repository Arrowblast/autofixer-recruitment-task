import { useColorScheme } from 'react-native';

const palettes = {
  light: {
    label: '#1B2431',
    secondaryLabel: '#5D5E75',
    separator: '#E5E7EB',
    systemBackground: '#FFFFFF',
    secondarySystemBackground: '#F0F4F8',
    accent: '#EA580C',
    onAccent: '#FFFFFF',
    navy: '#1B2431',
    cream: '#FFF7EF',
  },
  dark: {
    label: '#F8FAFC',
    secondaryLabel: '#AEAFBA',
    separator: '#3A4554',
    systemBackground: '#1B2431',
    secondarySystemBackground: '#243044',
    accent: '#EA580C',
    onAccent: '#FFFFFF',
    navy: '#F8FAFC',
    cream: '#3A2A1C',
  },
} as const;

export type ThemeColors = {
  [K in keyof (typeof palettes)['light']]: string;
};

export const colors: ThemeColors = palettes.light;

export function useColors() {
  const scheme = useColorScheme();
  return palettes[scheme === 'dark' ? 'dark' : 'light'];
}
