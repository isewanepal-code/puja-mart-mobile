import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useTranslation } from '@/lib/i18n';

import { authApi } from '../api/auth.api';
import type { LoginForm, ResetForm, SignupForm } from '../schemas/form.schemas';
import { accountQueryKey, useSession } from '../session/SessionProvider';

export function useLogin() {
  const { completeSignIn } = useSession();
  return useMutation({
    mutationFn: (form: LoginForm) => authApi.login(form),
    onSuccess: completeSignIn,
  });
}

export function useSignup() {
  const { completeSignIn } = useSession();
  const { language } = useTranslation();
  return useMutation({
    mutationFn: async (form: SignupForm) => {
      const phone = form.phone || undefined;
      const response = await authApi.signup({
        email: form.email,
        fullName: form.fullName,
        password: form.password,
        phone,
      });
      if (form.smsReminders && phone) {
        // Opt-in is a nice-to-have; a failure must not undo the new account.
        await authApi.subscribeReminders({ phone, language }).catch(() => undefined);
      }
      return response;
    },
    onSuccess: completeSignIn,
  });
}

export function useGoogleSignIn() {
  const { completeSignIn } = useSession();
  return useMutation({
    mutationFn: (idToken: string) => authApi.google(idToken),
    onSuccess: completeSignIn,
  });
}

export function useForgotPassword() {
  return useMutation({ mutationFn: (email: string) => authApi.forgotPassword(email) });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (form: ResetForm) =>
      authApi.resetPassword({ token: form.token, password: form.password }),
  });
}

export function useUpdateAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authApi.updateAccount,
    onSuccess: (user) => queryClient.setQueryData(accountQueryKey, user),
  });
}
