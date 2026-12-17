import { useSyncExternalStore } from 'react';

import { STORAGE_KEYS } from '@/config/constants';
import { secureStorage } from '@/lib/storage/secure-storage';

let onboarded = false;
const listeners = new Set<() => void>();

/** Loaded once during bootstrap, before the first screen renders. */
export async function hydrateOnboarding(): Promise<void> {
  onboarded = (await secureStorage.get(STORAGE_KEYS.onboarded)) === '1';
}

export async function completeOnboarding(): Promise<void> {
  onboarded = true;
  listeners.forEach((listener) => listener());
  await secureStorage.set(STORAGE_KEYS.onboarded, '1');
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useIsOnboarded = () => useSyncExternalStore(subscribe, () => onboarded);
