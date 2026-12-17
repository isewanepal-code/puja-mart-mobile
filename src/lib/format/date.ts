import { toNepaliDigits } from './number';

const NE_MONTHS_BS = [
  'वैशाख',
  'जेठ',
  'असार',
  'साउन',
  'भदौ',
  'असोज',
  'कात्तिक',
  'मंसिर',
  'पुस',
  'माघ',
  'फागुन',
  'चैत',
] as const;
const EN_MONTHS_BS = [
  'Baisakh',
  'Jestha',
  'Asar',
  'Shrawan',
  'Bhadra',
  'Asoj',
  'Kartik',
  'Mangsir',
  'Poush',
  'Magh',
  'Falgun',
  'Chaitra',
] as const;

/** "2083-09-15" (Bikram Sambat) -> "पुस १५, २०८३" / "Poush 15, 2083". */
export function formatBsDate(
  bs: string | null | undefined,
  language: 'ne' | 'en',
  withYear = true,
) {
  if (!bs) return '';
  const [year, month, day] = bs.split('-').map((part) => Number.parseInt(part, 10));
  if (!year || !month || !day) return bs;
  const names = language === 'ne' ? NE_MONTHS_BS : EN_MONTHS_BS;
  const text = `${names[month - 1] ?? ''} ${day}${withYear ? `, ${year}` : ''}`;
  return language === 'ne' ? toNepaliDigits(text) : text;
}

export const bsMonthName = (month: number, language: 'ne' | 'en') =>
  (language === 'ne' ? NE_MONTHS_BS : EN_MONTHS_BS)[month - 1] ?? '';

/** ISO date/timestamp -> "Dec 17, 2026" in the user's locale and language. */
export function formatDate(
  iso: string | null | undefined,
  language: 'ne' | 'en',
  withTime = false,
) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const text = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}),
  });
  return language === 'ne' ? toNepaliDigits(text) : text;
}

/** Local calendar date as YYYY-MM-DD (what the API's date fields expect). */
export function toIsoDay(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}
