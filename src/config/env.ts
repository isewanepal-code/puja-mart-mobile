import { z } from 'zod';

/**
 * Public build-time configuration. Expo inlines EXPO_PUBLIC_* variables into the bundle,
 * so nothing secret may ever be read here.
 */
const envSchema = z.object({
  apiUrl: z
    .url({ message: 'EXPO_PUBLIC_API_URL must be a full URL, e.g. https://host/api/v1' })
    .transform((url) => url.replace(/\/+$/, '')),
  webUrl: z
    .url()
    .default('https://staging.isewa.com.np')
    .transform((url) => url.replace(/\/+$/, '')),
  googleIosClientId: z.string().optional(),
  googleAndroidClientId: z.string().optional(),
  googleWebClientId: z.string().optional(),
});

export type Env = z.infer<typeof envSchema>;

const emptyToUndefined = (value: string | undefined) => (value ? value : undefined);

const parsed = envSchema.safeParse({
  apiUrl: process.env.EXPO_PUBLIC_API_URL,
  webUrl: emptyToUndefined(process.env.EXPO_PUBLIC_WEB_URL),
  googleIosClientId: emptyToUndefined(process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID),
  googleAndroidClientId: emptyToUndefined(process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID),
  googleWebClientId: emptyToUndefined(process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID),
});

if (!parsed.success) {
  // Fail loudly in development; a release build without an API URL is unusable anyway.
  throw new Error(
    `Invalid app configuration. Copy .env.example to .env and fill it in.\n${z.prettifyError(parsed.error)}`,
  );
}

export const env: Env = parsed.data;
