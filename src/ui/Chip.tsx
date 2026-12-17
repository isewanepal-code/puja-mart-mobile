import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: IconName;
  count?: string;
}

export function Chip({ label, selected = false, onPress, icon, count }: ChipProps) {
  const theme = useTheme();
  const fg = selected ? theme.colors.textOnPrimary : theme.colors.text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? theme.colors.primary : theme.colors.surface,
          borderColor: selected ? theme.colors.primary : theme.colors.border,
          opacity: pressed ? 0.75 : 1,
        },
      ]}
    >
      {icon ? <Icon name={icon} size={15} rawColor={fg} /> : null}
      <AppText variant="label" style={{ color: fg }} numberOfLines={1}>
        {label}
      </AppText>
      {count ? (
        <AppText
          variant="tiny"
          style={{ color: selected ? theme.colors.goldLight : theme.colors.textMuted }}
        >
          {count}
        </AppText>
      ) : null}
    </Pressable>
  );
}

export interface ChipOption<T extends string> {
  value: T;
  label: string;
  count?: string;
  icon?: IconName;
}

interface ChipGroupProps<T extends string> {
  options: readonly ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Horizontal scrolling row (default) or wrapping rows. */
  wrap?: boolean;
}

export function ChipGroup<T extends string>({
  options,
  value,
  onChange,
  wrap = false,
}: ChipGroupProps<T>) {
  const chips = options.map((option) => (
    <Chip
      key={option.value}
      label={option.label}
      count={option.count}
      icon={option.icon}
      selected={option.value === value}
      onPress={() => onChange(option.value)}
    />
  ));
  if (wrap)
    return (
      <ScrollView contentContainerStyle={styles.wrap} scrollEnabled={false}>
        {chips}
      </ScrollView>
    );
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      keyboardShouldPersistTaps="handled"
    >
      {chips}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  row: { gap: 8, paddingHorizontal: 16 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
