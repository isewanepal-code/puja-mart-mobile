import { STORAGE_KEYS } from '@/config/constants';
import { secureStorage } from '@/lib/storage/secure-storage';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

type Listener = (tokens: AuthTokens | null) => void;

/**
 * Holds the session tokens in memory for fast access and persists them in secure storage.
 * Nothing else in the app touches the tokens directly.
 */
class TokenStore {
  private tokens: AuthTokens | null = null;
  private guestCartToken: string | null = null;
  private listeners = new Set<Listener>();

  async hydrate(): Promise<void> {
    const [accessToken, refreshToken, guest] = await Promise.all([
      secureStorage.get(STORAGE_KEYS.accessToken),
      secureStorage.get(STORAGE_KEYS.refreshToken),
      secureStorage.get(STORAGE_KEYS.guestCartToken),
    ]);
    this.tokens = accessToken && refreshToken ? { accessToken, refreshToken } : null;
    this.guestCartToken = guest;
  }

  getTokens(): AuthTokens | null {
    return this.tokens;
  }

  async setTokens(tokens: AuthTokens | null): Promise<void> {
    this.tokens = tokens;
    if (tokens) {
      await Promise.all([
        secureStorage.set(STORAGE_KEYS.accessToken, tokens.accessToken),
        secureStorage.set(STORAGE_KEYS.refreshToken, tokens.refreshToken),
      ]);
    } else {
      await Promise.all([
        secureStorage.remove(STORAGE_KEYS.accessToken),
        secureStorage.remove(STORAGE_KEYS.refreshToken),
      ]);
    }
    this.listeners.forEach((listener) => listener(tokens));
  }

  getGuestCartToken(): string | null {
    return this.guestCartToken;
  }

  async setGuestCartToken(token: string | null): Promise<void> {
    this.guestCartToken = token;
    if (token) await secureStorage.set(STORAGE_KEYS.guestCartToken, token);
    else await secureStorage.remove(STORAGE_KEYS.guestCartToken);
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

export const tokenStore = new TokenStore();
