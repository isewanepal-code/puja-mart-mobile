/** App-wide constants that are not environment specific. */
export const API_PAGE_SIZE = 20;
export const SEARCH_DEBOUNCE_MS = 300;
export const MAX_LIST_PHOTOS = 6;
export const FREE_DELIVERY_FALLBACK = 2500;

/** Keys used in expo-secure-store. Keys may only contain [A-Za-z0-9._-]. */
export const STORAGE_KEYS = {
  accessToken: 'auth.accessToken',
  refreshToken: 'auth.refreshToken',
  guestCartToken: 'cart.guestToken',
  language: 'prefs.language',
  themeMode: 'prefs.themeMode',
  onboarded: 'prefs.onboarded',
  recentSearches: 'prefs.recentSearches',
} as const;
