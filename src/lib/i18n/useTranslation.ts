import { useCallback, useContext } from 'react';

import { formatMoney, formatNumber } from '@/lib/format/number';

import { LanguageContext, type Language } from './LanguageProvider';

/** A UI string in both languages: [Nepali, English]. */
export type Translatable = readonly [ne: string, en: string];

/** Declares a feature's UI strings with type checking. */
export const defineStrings = <T extends Record<string, Translatable>>(strings: T): T => strings;

const fill = (template: string, vars?: Record<string, string | number>) =>
  vars ? template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? '')) : template;

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}

/**
 * `t(strings.key, { count })` resolves a UI string; `name(item)` picks nameNe or nameEn;
 * `money` and `num` format figures with Devanagari digits in Nepali.
 */
export function useTranslation() {
  const { language, setLanguage } = useLanguage();

  const t = useCallback(
    (value: Translatable, vars?: Record<string, string | number>) => {
      const localisedVars = vars
        ? Object.fromEntries(
            Object.entries(vars).map(([k, v]) => [
              k,
              typeof v === 'number' ? formatNumber(v, language) : v,
            ]),
          )
        : undefined;
      return fill(language === 'ne' ? value[0] : value[1], localisedVars);
    },
    [language],
  );

  const name = useCallback(
    (item: { nameNe?: string | null; nameEn?: string | null } | null | undefined) =>
      (language === 'ne' ? item?.nameNe || item?.nameEn : item?.nameEn || item?.nameNe) ?? '',
    [language],
  );

  const pick = useCallback(
    (ne: string | null | undefined, en: string | null | undefined) =>
      (language === 'ne' ? ne || en : en || ne) ?? '',
    [language],
  );

  const money = useCallback(
    (amount: string | number | null | undefined) => formatMoney(amount, language),
    [language],
  );
  const num = useCallback((value: number) => formatNumber(value, language), [language]);

  return { t, name, pick, money, num, language, setLanguage };
}

export type { Language };
