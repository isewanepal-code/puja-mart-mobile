import {
  Mukta_400Regular,
  Mukta_500Medium,
  Mukta_600SemiBold,
  Mukta_700Bold,
  useFonts,
} from '@expo-google-fonts/mukta';
import { useEffect, useState } from 'react';

import { tokenStore } from '@/lib/api/token-store';

/** Loads fonts and the stored session before the first screen renders. */
export function useBootstrap(): boolean {
  const [fontsLoaded, fontError] = useFonts({
    Mukta_400Regular,
    Mukta_500Medium,
    Mukta_600SemiBold,
    Mukta_700Bold,
  });
  const [storeReady, setStoreReady] = useState(false);

  useEffect(() => {
    void tokenStore.hydrate().finally(() => setStoreReady(true));
  }, []);

  // A font failure should not block the app; system fonts take over.
  return storeReady && (fontsLoaded || !!fontError);
}
