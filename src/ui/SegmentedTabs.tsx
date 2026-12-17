import { Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedTabsProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: 'pill' | 'underline';
}

/** Tier tabs (आधारभूत / पूर्ण / विशेष) and in-screen tabs (सामग्री सूची / तयारी किट / विधि). */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  variant = 'pill',
}: SegmentedTabsProps<T>) {
  const theme = useTheme();
  const c = theme.colors;
  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.container,
        variant === 'pill'
          ? {
              backgroundColor: c.surfaceMuted,
              borderColor: c.border,
              borderRadius: theme.radius.lg,
              padding: 4,
            }
          : { borderBottomWidth: 1, borderColor: c.divider },
      ]}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={[
              styles.tab,
              variant === 'pill'
                ? {
                    borderRadius: theme.radius.md,
                    backgroundColor: selected ? c.primary : 'transparent',
                  }
                : {
                    borderBottomWidth: 2.5,
                    borderColor: selected ? c.primaryText : 'transparent',
                  },
            ]}
          >
            <AppText
              variant={selected ? 'bodyStrong' : 'label'}
              numberOfLines={1}
              style={{
                color:
                  variant === 'pill'
                    ? selected
                      ? c.textOnPrimary
                      : c.textSecondary
                    : selected
                      ? c.primaryText
                      : c.textSecondary,
              }}
            >
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', borderWidth: 0 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
});
