import { ActivityIndicator, Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { useTheme, type Theme } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  accessibilityHint?: string;
}

const HEIGHT: Record<Size, number> = { sm: 36, md: 46, lg: 52 };

function palette(theme: Theme, variant: Variant) {
  const c = theme.colors;
  switch (variant) {
    case 'primary':
      return { bg: c.primary, pressed: c.primaryPressed, fg: c.textOnPrimary, border: c.primary };
    case 'secondary':
      return { bg: c.primarySoft, pressed: c.border, fg: c.primaryText, border: c.primarySoft };
    case 'outline':
      return {
        bg: 'transparent',
        pressed: c.surfaceMuted,
        fg: c.primaryText,
        border: c.primaryText,
      };
    case 'danger':
      return { bg: c.dangerSoft, pressed: c.border, fg: c.danger, border: c.dangerSoft };
    case 'ghost':
    default:
      return {
        bg: 'transparent',
        pressed: c.surfaceMuted,
        fg: c.primaryText,
        border: 'transparent',
      };
  }
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  accessibilityHint,
}: ButtonProps) {
  const theme = useTheme();
  const p = palette(theme, variant);
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          height: HEIGHT[size],
          paddingHorizontal: size === 'sm' ? 14 : 20,
          borderRadius: theme.radius.md,
          backgroundColor: pressed ? p.pressed : p.bg,
          borderColor: p.border,
          opacity: inactive && !loading ? 0.5 : 1,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={p.fg} />
      ) : (
        <View style={styles.row}>
          {icon ? <Icon name={icon} size={size === 'sm' ? 16 : 19} rawColor={p.fg} /> : null}
          <AppText
            variant={size === 'sm' ? 'label' : 'bodyStrong'}
            style={{ color: p.fg }}
            numberOfLines={1}
          >
            {label}
          </AppText>
          {iconRight ? (
            <Icon name={iconRight} size={size === 'sm' ? 16 : 19} rawColor={p.fg} />
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', borderWidth: 1.2 },
  fullWidth: { alignSelf: 'stretch' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
