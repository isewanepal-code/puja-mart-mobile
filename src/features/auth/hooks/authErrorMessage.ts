import { errorMessage, isApiError } from '@/lib/api';
import type { Translatable } from '@/lib/i18n';

import { authStrings as s } from '../strings';

/** Maps the API's auth error codes to friendly text. */
export function authErrorMessage(error: unknown, t: (value: Translatable) => string): string {
  if (isApiError(error)) {
    switch (error.code) {
      case 'AUTH_INVALID_CREDENTIALS':
      case 'AUTH_USER_NOT_FOUND':
      case 'AUTH_PASSWORD_NOT_SET':
        return t(s.badCredentials);
      case 'AUTH_CAPTCHA_REQUIRED':
      case 'AUTH_CAPTCHA_INVALID':
      case 'AUTH_ACCOUNT_LOCKED':
        return t(s.captchaRequired);
      case 'AUTH_RESET_TOKEN_INVALID':
        return t(s.codeInvalid);
      case 'AUTH_SOCIAL_TOKEN_INVALID':
      case 'AUTH_SOCIAL_EMAIL_REQUIRED':
        return t(s.googleFailed);
      default:
        if (error.isConflict) return t(s.emailTaken);
    }
  }
  return errorMessage(error);
}
