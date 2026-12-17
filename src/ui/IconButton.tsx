import { Pressable, StyleSheet, View } from 'react-native';

import { useTranslation } from '@/lib/i18n';
import { useTheme, type ColorTokens } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

interface IconButtonProps {
  icon: IconName;
  label: string;
  onPress?: () => void;
  badge?: number;
  size?: number;
  color?: keyof Omit<ColorTokens, 'tints'>;
  filled?: boolean;
}

/** A round, 44pt touch target with an optional count badge (cart, notifications). */
export function IconButton({
  icon,
  label,
  onPress,
  badge,
  size = 22,
  color = 'text',
  filled = false,
}: IconButtonProps) {
  const theme = useTheme();
  const { num } = useTranslation();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={badge ? `${label} (${badge})` : label}
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: filled ? theme.colors.surface : 'transparent',
          borderColor: filled ? theme.colors.border : 'transparent',
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Icon name={icon} size={size} color={color} />
      {badge ? (
        <View style={[styles.badge, { backgroundColor: theme.colors.primary }]}>
          <AppText variant="tiny" style={{ color: theme.colors.textOnPrimary }}>
            {badge > 99 ? `${num(99)}+` : num(badge)}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 0,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
