import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

import { useTranslation } from '@/lib/i18n';
import { AppText, Button, FormTextField } from '@/ui';

import { authErrorMessage } from '../hooks/authErrorMessage';
import { useForgotPassword } from '../hooks/useAuthMutations';
import { makeForgotSchema, type ForgotForm } from '../schemas/form.schemas';
import { authStrings as s } from '../strings';
import { AuthScaffold } from './AuthScaffold';
import { ResetPasswordStep } from './ResetPasswordStep';

const backToLogin = () => router.replace('/login');

/** Step 1 asks for the email; step 2 takes the emailed code and a new password. */
export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const forgot = useForgotPassword();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const schema = useMemo(() => makeForgotSchema(t), [t]);
  const { control, handleSubmit } = useForm<ForgotForm>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const onSubmit = handleSubmit(({ email }) =>
    forgot.mutate(email, { onSuccess: () => setSentTo(email) }),
  );

  if (sentTo) {
    return (
      <AuthScaffold headerTitle={t(s.forgotTitle)} title={t(s.resetTitle)}>
        <ResetPasswordStep
          email={sentTo}
          onChangeEmail={() => setSentTo(null)}
          onDone={backToLogin}
        />
      </AuthScaffold>
    );
  }

  return (
    <AuthScaffold
      headerTitle={t(s.forgotTitle)}
      title={t(s.forgotTitle)}
      subtitle={t(s.forgotBody)}
    >
      <FormTextField
        control={control}
        name="email"
        label={t(s.email)}
        icon="mail-outline"
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        onSubmitEditing={() => void onSubmit()}
      />
      {forgot.isError ? (
        <AppText variant="caption" color="danger">
          {authErrorMessage(forgot.error, t)}
        </AppText>
      ) : null}
      <Button
        label={t(s.sendCode)}
        size="lg"
        fullWidth
        loading={forgot.isPending}
        onPress={() => void onSubmit()}
      />
    </AuthScaffold>
  );
}

/** Opened from the reset link (pujamart://reset-password?token=…). */
export function ResetPasswordScreen() {
  const { t } = useTranslation();
  const { token } = useLocalSearchParams<{ token?: string }>();
  return (
    <AuthScaffold headerTitle={t(s.forgotTitle)} title={t(s.resetTitle)}>
      <ResetPasswordStep
        initialToken={typeof token === 'string' ? token : undefined}
        onDone={backToLogin}
      />
    </AuthScaffold>
  );
}
