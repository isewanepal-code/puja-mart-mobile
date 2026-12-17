import { Text, type TextProps, type TextStyle } from 'react-native';

import { useTheme, type ColorTokens, type TextVariant } from '@/theme';

type ColorName = keyof Omit<ColorTokens, 'tints'>;

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: ColorName;
  align?: TextStyle['textAlign'];
}

/** All text in the app goes through AppText so fonts and colours follow the theme. */
export function AppText({ variant = 'body', color = 'text', align, style, ...rest }: AppTextProps) {
  const theme = useTheme();
  return (
    <Text
      maxFontSizeMultiplier={1.4}
      {...rest}
      style={[theme.typography[variant], { color: theme.colors[color], textAlign: align }, style]}
    />
  );
}
