# Puja Mart (Ritam पूजा मार्ट) — mobile app

The iOS and Android app for Puja Mart: puja kits (आधारभूत / पूर्ण / विशेष), puja samagri lists,
the samagri shop, cart, checkout and orders. It talks to the Puja Sanskar API
(`isewanepal-code/puja-sanskar-api`) and follows the website at https://staging.isewa.com.np.

Built with Expo (SDK 58), React Native, TypeScript (strict) and Expo Router.

## Requirements

- Node.js 20 or newer and npm
- For iOS: a Mac with Xcode 16+ and an iOS simulator, or the Expo Go / a development build on an iPhone
- For Android: Android Studio with an emulator (API 34+), or a phone with USB debugging

## Getting started

```bash
npm install
cp .env.example .env   # then set EXPO_PUBLIC_API_URL
npm start              # Metro + QR code for Expo Go
```

Run on a simulator or device:

```bash
npm run ios        # opens the iOS simulator (macOS only)
npm run android    # opens the Android emulator or a connected device
```

For a native development build (needed for Google sign-in and production-like behaviour):

```bash
npx expo prebuild          # generates ios/ and android/ (git-ignored)
npx expo run:ios           # or: npx expo run:android
```

Release builds go through EAS: `npx eas build --platform ios|android` (needs an Expo account).

## Environment

All configuration comes from `.env` (git-ignored). `.env.example` lists every variable.
Only `EXPO_PUBLIC_*` variables reach the app and they are bundled into it, so **never put a
secret in them**. `src/config/env.ts` validates them with Zod at start-up.

| Variable                         | Purpose                                                         |
| -------------------------------- | --------------------------------------------------------------- |
| `EXPO_PUBLIC_API_URL`            | API base URL including `/api/v1`                                |
| `EXPO_PUBLIC_WEB_URL`            | Website, used for share links                                   |
| `EXPO_PUBLIC_GOOGLE_*_CLIENT_ID` | Optional Google sign-in client IDs; the button hides when empty |

## Scripts

| Script                                          | What it does                                                |
| ----------------------------------------------- | ----------------------------------------------------------- |
| `npm start`                                     | Start Metro                                                 |
| `npm run ios` / `npm run android`               | Start Metro and open a simulator or emulator                |
| `npm run typecheck`                             | `tsc --noEmit` (strict)                                     |
| `npm run lint` / `npm run lint:fix`             | ESLint (Expo config + Prettier, max 300 lines per file)     |
| `npm run format` / `npm run format:check`       | Prettier                                                    |
| `npm run export:ios` / `npm run export:android` | Bundle the JS for a platform (CI uses this as a smoke test) |

## Project structure

```
app/                     Expo Router routes only. Each file is a thin wrapper that renders a
                         screen from src/features. No logic or styling lives here.
  (tabs)/                The five bottom tabs: Home, Pujas, Kits, Shop (सामग्री), Account
src/
  config/                env.ts (validated public config), constants.ts (storage keys, sizes)
  lib/
    api/                 The single API layer: http-client.ts, token refresh, errors, schemas
    i18n/                Nepali/English: LanguageProvider, useTranslation, defineStrings
    format/              Money (रु १,२५०), Devanagari digits, Bikram Sambat dates
    storage/             expo-secure-store wrapper
  theme/                 Light and dark colour tokens from the design, Mukta typography,
                         spacing, ThemeProvider (system / light / dark)
  ui/                    Shared, feature-agnostic components (Button, Chip, Card, TextField,
                         QuantityStepper, Sheet, state views, …)
  providers/             App-wide providers, bootstrap (fonts, stored session), root stack
  features/<feature>/
    api/                 Endpoint functions for this feature (use lib/api/http)
    hooks/               TanStack Query hooks wrapping the api functions
    schemas/             Zod schemas for API responses and forms
    types/               Types inferred from the schemas
    components/          The feature's screens and their parts
    strings.ts           The feature's UI strings in Nepali and English
    index.ts             The feature's public surface (what app/ routes import)
```

Rules the code follows:

- Routes in `app/` stay thin: `export { KitDetailScreen as default } from '@/features/kits'`.
- Features import shared code (`@/ui`, `@/lib`, `@/theme`) and other features only through their
  `index.ts`. Deep relative imports (`../../`) are blocked by ESLint; use the `@/` alias.
- No file over 300 lines (enforced by ESLint `max-lines`).

## API layer

`src/lib/api/http-client.ts` is the only place that calls `fetch`:

- Base URL from `EXPO_PUBLIC_API_URL`; query strings built from typed params.
- Adds `Authorization: Bearer <accessToken>`; on a 401 it refreshes once through
  `POST /auth/refresh` (concurrent 401s share one refresh) and retries the request.
  If the refresh token is rejected, the session is cleared.
- Sends the guest cart token as `X-Cart-Token` for guest cart calls.
- Unwraps the API envelope `{ success, message, data }` and validates `data` with the endpoint's
  Zod schema, so screens only ever see typed, checked data.
- Every failure becomes an `ApiError` (`network`, `timeout`, `http`, `parse`, `unauthorized`)
  with the API's `error.code` and field details; `errorMessage()` turns it into user text.
- Requests time out after 20 s.

Each feature groups its endpoints in `features/<feature>/api` and exposes TanStack Query hooks
in `features/<feature>/hooks`. Query keys live next to the hooks.

## Security

- Access and refresh tokens and the guest cart token live only in `expo-secure-store`
  (Keychain / Android Keystore), held in memory by `lib/api/token-store.ts`.
- No secrets in the code or the repo; `.env` and `.env.*` are git-ignored (only `.env.example`
  is committed).
- Forms validate input with Zod + React Hook Form before anything is sent; API responses are
  validated with Zod before use.

## Branches

- `main` — releases only. Nobody pushes to it directly.
- `development` — the integration branch and the base of every pull request.
- `feature/<name>` — one branch per feature, branched from `development`, merged back by PR.
