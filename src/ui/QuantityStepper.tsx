import { Pressable, StyleSheet, View } from 'react-native';

import { useTranslation } from '@/lib/i18n';
import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { Icon } from './Icon';

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
  disabled?: boolean;
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  size = 'md',
  disabled = false,
}: QuantityStepperProps) {
  const theme = useTheme();
  const { num } = useTranslation();
  const dim = size === 'sm' ? 30 : 38;
  const canDec = !disabled && value > min;
  const canInc = !disabled && value < max;
  return (
    <View
      accessibilityRole="adjustable"
      accessibilityValue={{ now: value, min, max }}
      style={[
        styles.row,
        {
          borderColor: theme.colors.border,
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.md,
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Decrease"
        disabled={!canDec}
        onPress={() => onChange(value - 1)}
        style={[styles.btn, { width: dim, height: dim, opacity: canDec ? 1 : 0.35 }]}
      >
        <Icon
          name={value - 1 < 1 && min === 0 ? 'trash-outline' : 'remove'}
          size={18}
          color="primaryText"
        />
      </Pressable>
      <AppText variant="bodyStrong" style={[styles.value, { minWidth: size === 'sm' ? 22 : 30 }]}>
        {num(value)}
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Increase"
        disabled={!canInc}
        onPress={() => onChange(value + 1)}
        style={[styles.btn, { width: dim, height: dim, opacity: canInc ? 1 : 0.35 }]}
      >
        <Icon name="add" size={18} color="primaryText" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  btn: { alignItems: 'center', justifyContent: 'center' },
  value: { textAlign: 'center' },
});
