import { http } from '@/lib/api';

import { authTokensSchema, userSchema } from '../schemas/auth.schemas';

/** Customer auth and account endpoints (API: /auth, /auth/customers, /account). */
export const authApi = {
  login: (body: { email: string; password: string }) =>
    http.post('/auth/customers/login', { body, schema: authTokensSchema }),

  signup: (body: { email: string; fullName: string; password: string; phone?: string }) =>
    http.post('/auth/customers/signup', { body, schema: authTokensSchema }),

  google: (idToken: string) =>
    http.post('/auth/customers/google', { body: { token: idToken }, schema: authTokensSchema }),

  forgotPassword: (email: string) => http.post('/auth/forgot-password', { body: { email } }),

  resetPassword: (body: { token: string; password: string }) =>
    http.post('/auth/reset-password', { body }),

  logout: (refreshToken: string) => http.post('/auth/logout', { body: { refreshToken } }),

  account: () => http.get('/account', { schema: userSchema }),

  updateAccount: (body: { fullName?: string; phone?: string | null }) =>
    http.patch('/account', { body, schema: userSchema }),

  changePassword: (body: { currentPassword: string; newPassword: string }) =>
    http.post('/auth/change-password', { body }),

  subscribeReminders: (body: { phone: string; language: 'ne' | 'en' }) =>
    http.post('/reminder-subscriptions', { body }),
};
