import { router } from 'expo-router';
import { useCallback } from 'react';

/** Leaves the auth flow: back to where the user came from, or home. */
export function useFinishAuth() {
  return useCallback(() => {
    if (router.canDismiss()) router.dismissAll();
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, []);
}
