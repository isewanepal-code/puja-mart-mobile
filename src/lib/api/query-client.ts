import { QueryClient } from '@tanstack/react-query';

import { isApiError } from './api-error';

/** Shared TanStack Query client: no retries on 4xx, short retries on network errors. */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      retry: (failureCount, error) => {
        if (isApiError(error) && error.status !== null && error.status < 500) return false;
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});
