import type { TextStyle } from 'react-native';

/** Mukta covers Devanagari and Latin, so one family serves Nepali and English. */
export const fontFamily = {
  regular: 'Mukta_400Regular',
  medium: 'Mukta_500Medium',
  semibold: 'Mukta_600SemiBold',
  bold: 'Mukta_700Bold',
} as const;

export type TextVariant =
  | 'display'
  | 'title'
  | 'heading'
  | 'subheading'
  | 'body'
  | 'bodyStrong'
  | 'label'
  | 'caption'
  | 'tiny';

export const typography: Record<TextVariant, TextStyle> = {
  display: { fontFamily: fontFamily.bold, fontSize: 26, lineHeight: 34 },
  title: { fontFamily: fontFamily.bold, fontSize: 21, lineHeight: 29 },
  heading: { fontFamily: fontFamily.bold, fontSize: 18, lineHeight: 25 },
  subheading: { fontFamily: fontFamily.semibold, fontSize: 16, lineHeight: 22 },
  body: { fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 22 },
  bodyStrong: { fontFamily: fontFamily.semibold, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fontFamily.medium, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 18 },
  tiny: { fontFamily: fontFamily.medium, fontSize: 11.5, lineHeight: 15 },
};
