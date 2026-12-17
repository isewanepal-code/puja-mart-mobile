import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { useTranslation, type Language } from '@/lib/i18n';
import { useTheme } from '@/theme';
import { AppText, Button, Icon, Screen } from '@/ui';

import { completeOnboarding } from '../onboarding-store';
import { onboardingStrings as s } from '../strings';

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'ne', label: 'नेपाली' },
  { value: 'en', label: 'English' },
];

export function OnboardingScreen() {
  const theme = useTheme();
  const { t, language, setLanguage } = useTranslation();
  const c = theme.colors;

  const start = async (next: '/' | '/login') => {
    await completeOnboarding();
    router.replace('/');
    if (next === '/login') router.push('/login');
  };

  return (
    <Screen edges={['top', 'bottom']} contentStyle={styles.content}>
      <View style={[styles.hero, { backgroundColor: c.primary }]}>
        <AppText variant="caption" style={{ color: c.goldLight }}>
          {t(s.welcome)}
        </AppText>
        <AppText variant="tiny" style={[styles.brand, { color: c.goldLight }]}>
          RITAM
        </AppText>
        <AppText variant="display" style={{ color: c.textOnPrimary }}>
          पूजा मार्ट
        </AppText>
        <AppText variant="title" style={[styles.heroText, { color: c.textOnPrimary }]}>
          {t(s.hero)}
        </AppText>
      </View>
      <View style={styles.points}>
        {[s.point1, s.point2, s.point3].map((point) => (
          <View key={point[1]} style={styles.point}>
            <Icon name="checkmark-circle" size={20} color="success" />
            <AppText variant="body">{t(point)}</AppText>
          </View>
        ))}
      </View>
      <AppText variant="label" color="textSecondary" align="center">
        {t(s.chooseLanguage)}
      </AppText>
      <View style={styles.languages}>
        {LANGUAGES.map((option) => {
          const selected = option.value === language;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => setLanguage(option.value)}
              style={[
                styles.language,
                {
                  borderColor: selected ? c.primaryText : c.border,
                  backgroundColor: selected ? c.primarySoft : c.surface,
                },
              ]}
            >
              <AppText variant="subheading" color={selected ? 'primaryText' : 'text'}>
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      <Button label={t(s.start)} size="lg" fullWidth onPress={() => void start('/')} />
      <View style={styles.loginRow}>
        <AppText variant="body" color="textSecondary">
          {t(s.haveAccount)}
        </AppText>
        <Pressable accessibilityRole="link" onPress={() => void start('/login')}>
          <AppText variant="bodyStrong" color="primaryText">
            {t(s.login)}
          </AppText>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 18 },
  hero: { borderRadius: 22, padding: 24, gap: 2 },
  brand: { letterSpacing: 3, marginTop: 8 },
  heroText: { marginTop: 14 },
  points: { gap: 10 },
  point: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  languages: { flexDirection: 'row', gap: 12 },
  language: {
    flex: 1,
    height: 56,
    borderWidth: 1.5,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginRow: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
});
