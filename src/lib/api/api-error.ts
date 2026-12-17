/** Every failed API call surfaces as an ApiError, whatever went wrong underneath. */
export type ApiErrorKind = 'network' | 'timeout' | 'http' | 'parse' | 'unauthorized';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status: number | null;
  readonly code: string | null;
  readonly details: unknown;

  constructor(params: {
    kind: ApiErrorKind;
    message: string;
    status?: number | null;
    code?: string | null;
    details?: unknown;
  }) {
    super(params.message);
    this.name = 'ApiError';
    this.kind = params.kind;
    this.status = params.status ?? null;
    this.code = params.code ?? null;
    this.details = params.details;
  }

  get isUnauthorized(): boolean {
    return this.status === 401 || this.kind === 'unauthorized';
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }

  get isConflict(): boolean {
    return this.status === 409;
  }

  /** Field errors from the API's validation pipe, keyed by property name when available. */
  get fieldErrors(): Record<string, string> {
    const result: Record<string, string> = {};
    if (!Array.isArray(this.details)) return result;
    for (const entry of this.details) {
      if (entry && typeof entry === 'object' && 'field' in entry && 'message' in entry) {
        const { field, message } = entry as { field: unknown; message: unknown };
        if (typeof field === 'string' && typeof message === 'string') result[field] = message;
      }
    }
    return result;
  }
}

export const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

/** A short, human message for any error, for toasts and error states. */
export function errorMessage(error: unknown, fallback = 'केही गडबड भयो। फेरि प्रयास गर्नुहोस्।'): string {
  if (isApiError(error)) {
    if (error.kind === 'network') return 'इन्टरनेट जडान छैन। जाँचेर फेरि प्रयास गर्नुहोस्।';
    if (error.kind === 'timeout') return 'सर्भरले ढिलो जवाफ दियो। फेरि प्रयास गर्नुहोस्।';
    return error.message || fallback;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
