import type { z } from 'zod';

import { env } from '@/config/env';

import { ApiError } from './api-error';
import { toQueryString, type QueryParams } from './query-string';
import { refreshSession } from './refresh-session';
import { errorEnvelopeSchema, successEnvelopeSchema } from './schemas';
import { tokenStore } from './token-store';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestOptions<S extends z.ZodType | undefined> {
  /** Validates `data` of the response envelope. Leave out for 204 responses. */
  schema?: S;
  query?: QueryParams;
  /** JSON body, or FormData for uploads. */
  body?: unknown;
  /** Send the guest cart token as X-Cart-Token. */
  withCartToken?: boolean;
  signal?: AbortSignal;
  timeoutMs?: number;
}

type Result<S> = S extends z.ZodType ? z.infer<S> : void;

const DEFAULT_TIMEOUT_MS = 20_000;

/**
 * The single HTTP entry point. It adds the base URL and auth header, refreshes an
 * expired access token once, unwraps the { success, data } envelope, validates the
 * payload with Zod and turns every failure into an ApiError.
 */
async function request<S extends z.ZodType | undefined = undefined>(
  method: Method,
  path: string,
  options: RequestOptions<S> = {},
  isRetry = false,
): Promise<Result<S>> {
  const response = await send(method, path, options);

  if (response.status === 401 && !isRetry && tokenStore.getTokens()) {
    const refreshed = await refreshSession();
    if (refreshed) return request(method, path, options, true);
  }

  if (!response.ok) throw await toApiError(response);
  if (response.status === 204 || !options.schema) return undefined as Result<S>;

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError({
      kind: 'parse',
      status: response.status,
      message: 'Invalid server response',
    });
  }
  const envelope = successEnvelopeSchema.safeParse(json);
  if (!envelope.success) {
    throw new ApiError({
      kind: 'parse',
      status: response.status,
      message: 'Invalid server response',
    });
  }
  const parsed = options.schema.safeParse(envelope.data.data);
  if (!parsed.success) {
    if (__DEV__) console.warn(`[api] ${method} ${path} response mismatch`, parsed.error.issues);
    throw new ApiError({
      kind: 'parse',
      status: response.status,
      message: 'Unexpected server response',
      details: parsed.error.issues,
    });
  }
  return parsed.data as Result<S>;
}

async function send<S extends z.ZodType | undefined>(
  method: Method,
  path: string,
  options: RequestOptions<S>,
): Promise<Response> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  const tokens = tokenStore.getTokens();
  if (tokens) headers.Authorization = `Bearer ${tokens.accessToken}`;
  const cartToken = options.withCartToken ? tokenStore.getGuestCartToken() : null;
  if (cartToken) headers['X-Cart-Token'] = cartToken;

  let body: BodyInit | undefined;
  if (options.body instanceof FormData) {
    body = options.body;
  } else if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(options.body);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const onAbort = () => controller.abort();
  options.signal?.addEventListener('abort', onAbort);

  try {
    return await fetch(`${env.apiUrl}${path}${toQueryString(options.query)}`, {
      method,
      headers,
      body,
      signal: controller.signal,
    });
  } catch (error) {
    if (options.signal?.aborted) throw error;
    const timedOut = controller.signal.aborted;
    throw new ApiError({
      kind: timedOut ? 'timeout' : 'network',
      message: timedOut ? 'Request timed out' : 'Network request failed',
    });
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener('abort', onAbort);
  }
}

async function toApiError(response: Response): Promise<ApiError> {
  let message = `Request failed (${response.status})`;
  let code: string | null = null;
  let details: unknown;
  try {
    const parsed = errorEnvelopeSchema.safeParse(await response.json());
    if (parsed.success) {
      message = parsed.data.message ?? message;
      code = parsed.data.error?.code ?? null;
      details = parsed.data.error?.details;
    }
  } catch {
    // Non-JSON error body (e.g. a proxy page); keep the generic message.
  }
  return new ApiError({
    kind: response.status === 401 ? 'unauthorized' : 'http',
    status: response.status,
    code,
    message,
    details,
  });
}

export const http = {
  get: <S extends z.ZodType | undefined = undefined>(path: string, options?: RequestOptions<S>) =>
    request<S>('GET', path, options),
  post: <S extends z.ZodType | undefined = undefined>(path: string, options?: RequestOptions<S>) =>
    request<S>('POST', path, options),
  put: <S extends z.ZodType | undefined = undefined>(path: string, options?: RequestOptions<S>) =>
    request<S>('PUT', path, options),
  patch: <S extends z.ZodType | undefined = undefined>(path: string, options?: RequestOptions<S>) =>
    request<S>('PATCH', path, options),
  delete: <S extends z.ZodType | undefined = undefined>(
    path: string,
    options?: RequestOptions<S>,
  ) => request<S>('DELETE', path, options),
};
