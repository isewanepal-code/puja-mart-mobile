import { darkColors, lightColors, type ColorTokens } from './colors';
import { radius, spacing } from './spacing';
import { fontFamily, typography } from './typography';

export type ColorScheme = 'light' | 'dark';
export type ThemeMode = ColorScheme | 'system';

export interface Theme {
  scheme: ColorScheme;
  colors: ColorTokens;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  fontFamily: typeof fontFamily;
}

export const buildTheme = (scheme: ColorScheme): Theme => ({
  scheme,
  colors: scheme === 'dark' ? darkColors : lightColors,
  spacing,
  radius,
  typography,
  fontFamily,
});
