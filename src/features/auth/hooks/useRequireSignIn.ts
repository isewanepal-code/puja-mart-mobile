import { router } from 'expo-router';
import { useCallback } from 'react';

import { useSession } from '../session/SessionProvider';

/** Runs `action` when signed in; otherwise opens the login screen. */
export function useRequireSignIn() {
  const { isSignedIn } = useSession();
  return useCallback(
    (action: () => void) => {
      if (isSignedIn) action();
      else router.push('/login');
    },
    [isSignedIn],
  );
}
