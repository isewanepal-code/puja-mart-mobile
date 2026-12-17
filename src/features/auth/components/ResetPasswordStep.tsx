import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Alert, StyleSheet, View } from 'react-native';

import { useTranslation } from '@/lib/i18n';
import { AppText, Button, FormTextField } from '@/ui';

import { authErrorMessage } from '../hooks/authErrorMessage';
import { useForgotPassword, useResetPassword } from '../hooks/useAuthMutations';
import { makeResetSchema, type ResetForm } from '../schemas/form.schemas';
import { authStrings as s } from '../strings';

const RESEND_SECONDS = 45;

interface ResetPasswordStepProps {
  email?: string;
  initialToken?: string;
  onChangeEmail?: () => void;
  onDone: () => void;
}

/** The design's code screen (Otp), used here for the emailed password-reset code. */
export function ResetPasswordStep({
  email,
  initialToken,
  onChangeEmail,
  onDone,
}: ResetPasswordStepProps) {
  const { t, num } = useTranslation();
  const reset = useResetPassword();
  const resend = useForgotPassword();
  const [secondsLeft, setSecondsLeft] = useState(email ? RESEND_SECONDS : 0);
  const schema = useMemo(() => makeResetSchema(t), [t]);
  const { control, handleSubmit } = useForm<ResetForm>({
    resolver: zodResolver(schema),
    defaultValues: { token: initialToken ?? '', password: '', confirm: '' },
  });

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((v) => v - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const onSubmit = handleSubmit((form) =>
    reset.mutate(form, {
      onSuccess: () => Alert.alert(t(s.resetDone), undefined, [{ text: 'OK', onPress: onDone }]),
    }),
  );

  const time = `${num(Math.floor(secondsLeft / 60))}:${num(secondsLeft % 60).padStart(2, num(0))}`;

  return (
    <View style={styles.container}>
      {email ? (
        <AppText variant="body" color="textSecondary">
          {t(s.sentBody, { email })}
        </AppText>
      ) : null}
      {onChangeEmail ? (
        <Button label={t(s.changeEmail)} variant="ghost" size="sm" onPress={onChangeEmail} />
      ) : null}
      <FormTextField
        control={control}
        name="token"
        label={t(s.code)}
        icon="key-outline"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="oneTimeCode"
      />
      <FormTextField
        control={control}
        name="password"
        label={t(s.newPassword)}
        hint={t(s.passwordHint)}
        icon="lock-closed-outline"
        secureTextEntry
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <FormTextField
        control={control}
        name="confirm"
        label={t(s.confirmPassword)}
        icon="lock-closed-outline"
        secureTextEntry
        autoComplete="new-password"
      />
      {reset.isError ? (
        <AppText variant="caption" color="danger">
          {authErrorMessage(reset.error, t)}
        </AppText>
      ) : null}
      <Button
        label={t(s.confirm)}
        size="lg"
        fullWidth
        loading={reset.isPending}
        onPress={() => void onSubmit()}
      />
      {email ? (
        secondsLeft > 0 ? (
          <AppText variant="caption" color="textSecondary" align="center">
            {t(s.resendIn, { time })}
          </AppText>
        ) : (
          <Button
            label={t(s.resend)}
            variant="ghost"
            loading={resend.isPending}
            onPress={() =>
              resend.mutate(email, { onSuccess: () => setSecondsLeft(RESEND_SECONDS) })
            }
          />
        )
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: 14 } });
