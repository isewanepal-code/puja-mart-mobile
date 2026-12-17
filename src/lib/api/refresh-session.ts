import { z } from 'zod';

import { env } from '@/config/env';

import { ApiError } from './api-error';
import { successEnvelopeSchema } from './schemas';
import { tokenStore } from './token-store';

const refreshResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

let inFlight: Promise<boolean> | null = null;

/**
 * Trades the refresh token for a new pair. Concurrent 401s share one refresh call.
 * Resolves false (and clears the session) when the refresh token is no longer valid.
 */
export function refreshSession(): Promise<boolean> {
  if (!inFlight) {
    inFlight = doRefresh().finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}

async function doRefresh(): Promise<boolean> {
  const tokens = tokenStore.getTokens();
  if (!tokens) return false;
  let response: Response;
  try {
    response = await fetch(`${env.apiUrl}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ refreshToken: tokens.refreshToken }),
    });
  } catch {
    // Offline: keep the session and let the caller report the network error.
    throw new ApiError({ kind: 'network', message: 'Network request failed' });
  }
  if (!response.ok) {
    if (response.status === 401 || response.status === 403 || response.status === 400) {
      await tokenStore.setTokens(null);
      return false;
    }
    throw new ApiError({
      kind: 'http',
      status: response.status,
      message: 'Session refresh failed',
    });
  }
  const envelope = successEnvelopeSchema.safeParse(await response.json());
  const data = envelope.success ? refreshResponseSchema.safeParse(envelope.data.data) : null;
  if (!data?.success) {
    await tokenStore.setTokens(null);
    return false;
  }
  await tokenStore.setTokens(data.data);
  return true;
}
