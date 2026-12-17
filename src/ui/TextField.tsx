import { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: IconName;
  optionalLabel?: string;
}

export const TextField = forwardRef<TextInputInstance, TextFieldProps>(function TextField(
  { label, hint, error, icon, optionalLabel, secureTextEntry, multiline, ...rest },
  ref,
) {
  const theme = useTheme();
  const c = theme.colors;
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(!!secureTextEntry);
  const borderColor = error ? c.danger : focused ? c.primaryText : c.border;
  return (
    <View style={styles.wrapper}>
      {label ? (
        <View style={styles.labelRow}>
          <AppText variant="label">{label}</AppText>
          {optionalLabel ? (
            <AppText variant="caption" color="textMuted">
              {optionalLabel}
            </AppText>
          ) : null}
        </View>
      ) : null}
      <View
        style={[
          styles.field,
          { borderColor, backgroundColor: c.surface, borderRadius: theme.radius.md },
          multiline && styles.multiline,
        ]}
      >
        {icon ? <Icon name={icon} size={19} color="textMuted" /> : null}
        <TextInput
          ref={ref}
          placeholderTextColor={c.textMuted}
          selectionColor={c.primaryText}
          secureTextEntry={hidden}
          multiline={multiline}
          accessibilityLabel={label}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          {...rest}
          style={[
            styles.input,
            theme.typography.body,
            { color: c.text },
            multiline && { textAlignVertical: 'top', minHeight: 88 },
          ]}
        />
        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            hitSlop={8}
            onPress={() => setHidden((h) => !h)}
          >
            <Icon name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color="textMuted" />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText variant="caption" color="danger" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" color="textMuted">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1.2,
  },
  multiline: { alignItems: 'flex-start', paddingVertical: 10 },
  input: { flex: 1, paddingVertical: 10 },
});
