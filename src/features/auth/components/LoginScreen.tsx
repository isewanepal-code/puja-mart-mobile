import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, View } from 'react-native';

import { useTranslation } from '@/lib/i18n';
import { AppText, Button, FormTextField } from '@/ui';

import { authErrorMessage } from '../hooks/authErrorMessage';
import { useLogin } from '../hooks/useAuthMutations';
import { useFinishAuth } from '../hooks/useFinishAuth';
import { makeLoginSchema, type LoginForm } from '../schemas/form.schemas';
import { authStrings as s } from '../strings';
import { AuthScaffold, OrDivider } from './AuthScaffold';
import { GoogleSignInButton, isGoogleSignInConfigured } from './GoogleSignInButton';

export function LoginScreen() {
  const { t } = useTranslation();
  const finish = useFinishAuth();
  const login = useLogin();
  const schema = useMemo(() => makeLoginSchema(t), [t]);
  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit((form) => login.mutate(form, { onSuccess: finish }));

  return (
    <AuthScaffold headerTitle={t(s.loginHeader)} title={t(s.loginTitle)} subtitle={t(s.loginPerks)}>
      {isGoogleSignInConfigured() ? (
        <>
          <GoogleSignInButton onSignedIn={finish} />
          <OrDivider label={t(s.or)} />
        </>
      ) : null}
      <FormTextField
        control={control}
        name="email"
        label={t(s.email)}
        icon="mail-outline"
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
      />
      <FormTextField
        control={control}
        name="password"
        label={t(s.password)}
        icon="lock-closed-outline"
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => void onSubmit()}
      />
      <Pressable
        accessibilityRole="link"
        onPress={() => router.push('/forgot-password')}
        style={styles.forgot}
      >
        <AppText variant="label" color="primaryText">
          {t(s.forgot)}
        </AppText>
      </Pressable>
      {login.isError ? (
        <AppText variant="caption" color="danger" accessibilityLiveRegion="polite">
          {authErrorMessage(login.error, t)}
        </AppText>
      ) : null}
      <Button
        label={t(s.login)}
        size="lg"
        fullWidth
        loading={login.isPending}
        onPress={() => void onSubmit()}
      />
      <View style={styles.row}>
        <AppText variant="body" color="textSecondary">
          {t(s.noAccount)}
        </AppText>
        <Link href="/signup" replace>
          <AppText variant="bodyStrong" color="primaryText">
            {t(s.createAccount)}
          </AppText>
        </Link>
      </View>
      <Button label={t(s.browseGuest)} variant="ghost" onPress={finish} />
    </AuthScaffold>
  );
}

const styles = StyleSheet.create({
  forgot: { alignSelf: 'flex-end' },
  row: { flexDirection: 'row', justifyContent: 'center', gap: 6, flexWrap: 'wrap' },
});
