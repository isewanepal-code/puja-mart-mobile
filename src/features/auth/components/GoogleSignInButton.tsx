import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { Alert, Platform } from 'react-native';

import { env } from '@/config/env';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/ui';

import { authErrorMessage } from '../hooks/authErrorMessage';
import { useGoogleSignIn } from '../hooks/useAuthMutations';
import { authStrings as s } from '../strings';

WebBrowser.maybeCompleteAuthSession();

/** True when a Google client ID is configured for this platform. */
export const isGoogleSignInConfigured = () =>
  Platform.OS === 'ios'
    ? !!env.googleIosClientId
    : Platform.OS === 'android'
      ? !!env.googleAndroidClientId
      : !!env.googleWebClientId;

/** Gets a Google ID token and trades it for a session at POST /auth/customers/google. */
export function GoogleSignInButton({ onSignedIn }: { onSignedIn: () => void }) {
  const { t } = useTranslation();
  const googleSignIn = useGoogleSignIn();
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    iosClientId: env.googleIosClientId,
    androidClientId: env.googleAndroidClientId,
    webClientId: env.googleWebClientId,
  });

  const { mutate } = googleSignIn;
  useEffect(() => {
    if (response?.type !== 'success') {
      if (response?.type === 'error') Alert.alert(t(s.googleFailed));
      return;
    }
    const idToken = response.params.id_token;
    if (!idToken) {
      Alert.alert(t(s.googleFailed));
      return;
    }
    mutate(idToken, {
      onSuccess: onSignedIn,
      onError: (error) => Alert.alert(authErrorMessage(error, t)),
    });
  }, [response, mutate, onSignedIn, t]);

  return (
    <Button
      label={t(s.google)}
      icon="logo-google"
      variant="outline"
      fullWidth
      disabled={!request}
      loading={googleSignIn.isPending}
      onPress={() => void promptAsync()}
    />
  );
}
