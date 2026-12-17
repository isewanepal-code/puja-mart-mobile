import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

type Tone = 'primary' | 'gold' | 'success' | 'neutral' | 'danger' | 'festival';

export function Badge({ label, tone = 'primary' }: { label: string; tone?: Tone }) {
  const c = useTheme().colors;
  const colors: Record<Tone, { bg: string; fg: string }> = {
    primary: { bg: c.primary, fg: c.textOnPrimary },
    gold: { bg: c.gold, fg: '#2A1B14' },
    success: { bg: c.successSoft, fg: c.success },
    neutral: { bg: c.surfaceMuted, fg: c.textSecondary },
    danger: { bg: c.dangerSoft, fg: c.danger },
    festival: { bg: c.festivalBg, fg: c.festivalText },
  };
  const { bg, fg } = colors[tone];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <AppText variant="tiny" style={{ color: fg }} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
});
