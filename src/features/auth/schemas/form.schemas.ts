import { z } from 'zod';

import type { Translatable } from '@/lib/i18n';

import { authStrings as s } from '../strings';

type T = (value: Translatable) => string;

/** The API's rules: passwords 12–128 characters, phone /^\+?[0-9]{7,15}$/. */
export const PASSWORD_MIN = 12;
const PHONE_PATTERN = /^\+?[0-9]{7,15}$/;

const email = (t: T) => z.string().trim().min(1, t(s.emailRequired)).email(t(s.emailInvalid));

const newPassword = (t: T) =>
  z.string().min(PASSWORD_MIN, t(s.passwordMin)).max(128, t(s.passwordMax));

/** Turns "98XXXXXXXX" into "+97798XXXXXXXX"; leaves "+…" as typed. Empty stays empty. */
export const normalisePhone = (value: string) => {
  const digits = value.replace(/[\s-]/g, '');
  if (!digits) return '';
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('977')) return `+${digits}`;
  return /^9[678]\d{8}$/.test(digits) ? `+977${digits}` : digits;
};

export const makeLoginSchema = (t: T) =>
  z.object({
    email: email(t),
    password: z.string().min(1, t(s.passwordRequired)),
  });

export const makeSignupSchema = (t: T) =>
  z.object({
    fullName: z.string().trim().min(2, t(s.nameRequired)).max(120),
    email: email(t),
    phone: z
      .string()
      .trim()
      .transform(normalisePhone)
      .refine((v) => v === '' || PHONE_PATTERN.test(v), t(s.phoneInvalid)),
    password: newPassword(t),
    smsReminders: z.boolean(),
  });

export const makeForgotSchema = (t: T) => z.object({ email: email(t) });

export const makeResetSchema = (t: T) =>
  z
    .object({
      token: z.string().trim().min(20, t(s.codeInvalid)).max(128, t(s.codeInvalid)),
      password: newPassword(t),
      confirm: z.string(),
    })
    .refine((v) => v.password === v.confirm, { path: ['confirm'], message: t(s.passwordMismatch) });

export type LoginForm = z.infer<ReturnType<typeof makeLoginSchema>>;
export type SignupFormInput = z.input<ReturnType<typeof makeSignupSchema>>;
export type SignupForm = z.output<ReturnType<typeof makeSignupSchema>>;
export type ForgotForm = z.infer<ReturnType<typeof makeForgotSchema>>;
export type ResetForm = z.infer<ReturnType<typeof makeResetSchema>>;
