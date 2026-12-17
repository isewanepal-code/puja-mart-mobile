const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

/** Replaces 0-9 with Devanagari digits. */
export const toNepaliDigits = (value: string): string =>
  value.replace(/[0-9]/g, (d) => DEVANAGARI_DIGITS[Number(d)] ?? d);

/** South Asian grouping: 1,25,000. */
function groupSouthAsian(integer: string): string {
  if (integer.length <= 3) return integer;
  const last3 = integer.slice(-3);
  const rest = integer.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${rest},${last3}`;
}

export function formatNumber(value: number, language: 'ne' | 'en' = 'ne'): string {
  const negative = value < 0;
  const [integer = '0', fraction] = Math.abs(value).toString().split('.');
  const grouped = groupSouthAsian(integer) + (fraction ? `.${fraction}` : '');
  const text = (negative ? '-' : '') + grouped;
  return language === 'ne' ? toNepaliDigits(text) : text;
}

/** "1250.00" -> "रु १,२५०" (Nepali) or "Rs 1,250" (English); paisa only when non-zero. */
export function formatMoney(
  amount: string | number | null | undefined,
  language: 'ne' | 'en' = 'ne',
): string {
  const value = typeof amount === 'string' ? Number.parseFloat(amount) : (amount ?? 0);
  const safe = Number.isFinite(value) ? value : 0;
  const rounded = Math.round(safe * 100) / 100;
  const hasPaisa = Math.round(rounded * 100) % 100 !== 0;
  const fixed = hasPaisa ? Math.abs(rounded).toFixed(2) : Math.abs(Math.round(rounded)).toString();
  const [integer = '0', fraction] = fixed.split('.');
  let text = groupSouthAsian(integer) + (fraction ? `.${fraction}` : '');
  if (rounded < 0) text = `-${text}`;
  return language === 'ne' ? `रु ${toNepaliDigits(text)}` : `Rs ${text}`;
}

/** Parses an API money string to a number (0 when missing). */
export const toAmount = (value: string | null | undefined): number => {
  const n = value ? Number.parseFloat(value) : 0;
  return Number.isFinite(n) ? n : 0;
};
