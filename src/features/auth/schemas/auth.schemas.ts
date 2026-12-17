import { z } from 'zod';

/** Response shapes of /auth and /account (see AuthTokensResponse, UserResponse in the API). */
export const userSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullName: z.string(),
  phone: z.string().nullable(),
  emailVerified: z.boolean(),
  hasPassword: z.boolean().optional(),
  roles: z.array(z.string()).optional(),
  status: z.string().optional(),
});

export const authTokensSchema = z.object({
  tokenType: z.string().optional(),
  accessToken: z.string(),
  accessTokenExpiresAt: z.string().optional(),
  refreshToken: z.string(),
  refreshTokenExpiresAt: z.string().optional(),
  user: userSchema,
});

export type User = z.infer<typeof userSchema>;
export type AuthTokensResponse = z.infer<typeof authTokensSchema>;
