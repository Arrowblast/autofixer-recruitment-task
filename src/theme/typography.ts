import type { TextStyle } from 'react-native';

export const fontFamily = {
  regular: 'Montserrat_400Regular',
  semibold: 'Montserrat_600SemiBold',
  bold: 'Montserrat_700Bold',
  black: 'Montserrat_900Black',
} as const;

export const type = {
  largeTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 28,
  },
  title: {
    fontFamily: fontFamily.semibold,
    fontSize: 22,
  },
  headline: {
    fontFamily: fontFamily.semibold,
    fontSize: 17,
  },
  body: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
  },
  subhead: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
  },
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
  },
} as const satisfies Record<string, TextStyle>;
