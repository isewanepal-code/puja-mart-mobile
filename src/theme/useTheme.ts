import { useContext, useMemo } from 'react';
import { StyleSheet } from 'react-native';

import { ThemeContext } from './ThemeProvider';
import type { Theme } from './theme';

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}

export const useTheme = (): Theme => useThemeContext().theme;

/** Memoised, theme-aware StyleSheet: `const styles = useStyles(makeStyles)`. */
type NamedStyles = Parameters<typeof StyleSheet.create>[0];

export function useStyles<T extends NamedStyles>(factory: (theme: Theme) => T): Readonly<T> {
  const theme = useTheme();
  return useMemo(() => StyleSheet.create(factory(theme)), [factory, theme]);
}
