import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { AppHeader, AppText, Divider, Screen } from '@/ui';

interface AuthScaffoldProps {
  headerTitle: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

/** Shared layout of the login, signup and password screens. */
export function AuthScaffold({ headerTitle, title, subtitle, children }: AuthScaffoldProps) {
  return (
    <Screen scroll={false} header={<AppHeader title={headerTitle} />}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.heading}>
            <AppText variant="display" accessibilityRole="header">
              {title}
            </AppText>
            {subtitle ? (
              <AppText variant="body" color="textSecondary">
                {subtitle}
              </AppText>
            ) : null}
          </View>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

export function OrDivider({ label }: { label: string }) {
  return (
    <View style={styles.orRow}>
      <View style={styles.orLine}>
        <Divider />
      </View>
      <AppText variant="caption" color="textMuted">
        {label}
      </AppText>
      <View style={styles.orLine}>
        <Divider />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 20, gap: 16, paddingBottom: 40 },
  heading: { gap: 6, marginBottom: 4 },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orLine: { flex: 1 },
});
