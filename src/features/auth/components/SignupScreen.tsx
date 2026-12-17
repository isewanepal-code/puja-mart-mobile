import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { env } from '@/config/env';
import { useTranslation } from '@/lib/i18n';
import { AppText, Button, FormTextField, ToggleRow } from '@/ui';

import { authErrorMessage } from '../hooks/authErrorMessage';
import { useSignup } from '../hooks/useAuthMutations';
import { useFinishAuth } from '../hooks/useFinishAuth';
import { makeSignupSchema, type SignupForm, type SignupFormInput } from '../schemas/form.schemas';
import { authStrings as s } from '../strings';
import { AuthScaffold, OrDivider } from './AuthScaffold';
import { GoogleSignInButton, isGoogleSignInConfigured } from './GoogleSignInButton';

export function SignupScreen() {
  const { t } = useTranslation();
  const finish = useFinishAuth();
  const signup = useSignup();
  const schema = useMemo(() => makeSignupSchema(t), [t]);
  const { control, handleSubmit } = useForm<SignupFormInput, unknown, SignupForm>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', phone: '', password: '', smsReminders: true },
  });

  const onSubmit = handleSubmit((form) => signup.mutate(form, { onSuccess: finish }));
  const open = (path: string) => void WebBrowser.openBrowserAsync(`${env.webUrl}${path}`);

  return (
    <AuthScaffold headerTitle={t(s.signupTitle)} title={t(s.signupTitle)}>
      {isGoogleSignInConfigured() ? (
        <>
          <GoogleSignInButton onSignedIn={finish} />
          <OrDivider label={t(s.or)} />
        </>
      ) : null}
      <FormTextField
        control={control}
        name="fullName"
        label={t(s.fullName)}
        placeholder={t(s.fullNamePlaceholder)}
        icon="person-outline"
        autoComplete="name"
        textContentType="name"
      />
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
      />
      <FormTextField
        control={control}
        name="phone"
        label={t(s.mobile)}
        optionalLabel={t(s.optional)}
        icon="call-outline"
        placeholder="+977 98XXXXXXXX"
        keyboardType="phone-pad"
        autoComplete="tel"
        textContentType="telephoneNumber"
      />
      <FormTextField
        control={control}
        name="password"
        label={t(s.password)}
        hint={t(s.passwordHint)}
        icon="lock-closed-outline"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <Controller
        control={control}
        name="smsReminders"
        render={({ field: { value, onChange } }) => (
          <ToggleRow title={t(s.smsOptIn)} value={value} onChange={onChange} />
        )}
      />
      {signup.isError ? (
        <AppText variant="caption" color="danger" accessibilityLiveRegion="polite">
          {authErrorMessage(signup.error, t)}
        </AppText>
      ) : null}
      <Button
        label={t(s.signup)}
        size="lg"
        fullWidth
        loading={signup.isPending}
        onPress={() => void onSubmit()}
      />
      <AppText variant="caption" color="textSecondary" align="center">
        {t(s.termsLead)}{' '}
        <AppText variant="caption" color="primaryText" onPress={() => open('/pages/terms')}>
          {t(s.terms)}
        </AppText>{' '}
        {t(s.and)}{' '}
        <AppText variant="caption" color="primaryText" onPress={() => open('/pages/privacy')}>
          {t(s.privacy)}
        </AppText>
      </AppText>
      <View style={styles.row}>
        <AppText variant="body" color="textSecondary">
          {t(s.haveAccount)}
        </AppText>
        <Link href="/login" replace>
          <AppText variant="bodyStrong" color="primaryText">
            {t(s.login)}
          </AppText>
        </Link>
      </View>
    </AuthScaffold>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
});
