import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { tokenStore } from '@/lib/api';

import { authApi } from '../api/auth.api';
import type { AuthTokensResponse, User } from '../schemas/auth.schemas';
import { sessionEvents } from './session-events';

export const accountQueryKey = ['account'] as const;

interface SessionContextValue {
  isSignedIn: boolean;
  user: User | null;
  isLoadingUser: boolean;
  /** Stores the tokens from login/signup and tells other features. */
  completeSignIn: (response: AuthTokensResponse) => Promise<void>;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [isSignedIn, setSignedIn] = useState(() => tokenStore.getTokens() !== null);

  // The HTTP client clears tokens when a refresh fails; follow it here.
  useEffect(() => tokenStore.subscribe((tokens) => setSignedIn(tokens !== null)), []);

  const accountQuery = useQuery({
    queryKey: accountQueryKey,
    queryFn: authApi.account,
    enabled: isSignedIn,
    staleTime: 5 * 60_000,
  });

  const completeSignIn = useCallback(
    async (response: AuthTokensResponse) => {
      await tokenStore.setTokens({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });
      queryClient.setQueryData(accountQueryKey, response.user);
      await sessionEvents.emitSignedIn();
    },
    [queryClient],
  );

  const signOut = useCallback(async () => {
    const tokens = tokenStore.getTokens();
    if (tokens) {
      // Best effort: revoke on the server, but always sign out locally.
      await authApi.logout(tokens.refreshToken).catch(() => undefined);
    }
    await tokenStore.setTokens(null);
    queryClient.clear();
  }, [queryClient]);

  const value = useMemo<SessionContextValue>(
    () => ({
      isSignedIn,
      user: isSignedIn ? (accountQuery.data ?? null) : null,
      isLoadingUser: isSignedIn && accountQuery.isPending,
      completeSignIn,
      signOut,
    }),
    [isSignedIn, accountQuery.data, accountQuery.isPending, completeSignIn, signOut],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) throw new Error('useSession must be used inside SessionProvider');
  return context;
}
