/** Colour tokens taken from the mobile design (light boards vs. their dark twins). */
export interface ColorTokens {
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  divider: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;
  primary: string;
  primaryPressed: string;
  primaryText: string;
  primarySoft: string;
  primaryDark: string;
  gold: string;
  goldLight: string;
  festivalBg: string;
  festivalBorder: string;
  festivalText: string;
  green: string;
  success: string;
  successSoft: string;
  danger: string;
  dangerSoft: string;
  warning: string;
  overlay: string;
  skeleton: string;
  tints: readonly [string, string, string, string, string];
}

export const lightColors: ColorTokens = {
  background: '#FFF8EF',
  surface: '#FFFFFF',
  surfaceMuted: '#FBF3E8',
  border: '#EEDFCB',
  divider: '#F1E6D6',
  text: '#2A1B14',
  textSecondary: '#6A5A4F',
  textMuted: '#9A8A7C',
  textOnPrimary: '#FFFFFF',
  primary: '#9B1C31',
  primaryPressed: '#741326',
  primaryText: '#9B1C31',
  primarySoft: '#FBE9EC',
  primaryDark: '#741326',
  gold: '#E9A23B',
  goldLight: '#F3C277',
  festivalBg: '#FDF1DC',
  festivalBorder: '#F1DDB4',
  festivalText: '#7A4B00',
  green: '#2F4A22',
  success: '#2F6B3A',
  successSoft: '#EAF3EA',
  danger: '#B3261E',
  dangerSoft: '#FCE8E6',
  warning: '#7A4B00',
  overlay: 'rgba(42, 27, 20, 0.45)',
  skeleton: '#F3E8DA',
  tints: ['#F9E7C9', '#F7E3D3', '#EFE0E6', '#F6DADA', '#E3EBD8'],
};

export const darkColors: ColorTokens = {
  background: '#15110E',
  surface: '#211B17',
  surfaceMuted: '#2A221D',
  border: '#3A3028',
  divider: '#312820',
  text: '#F3EAE0',
  textSecondary: '#B9AA9B',
  textMuted: '#8C7E71',
  textOnPrimary: '#FFFFFF',
  primary: '#A8283D',
  primaryPressed: '#8C1F32',
  primaryText: '#F2899A',
  primarySoft: '#3E1C23',
  primaryDark: '#F5B3BE',
  gold: '#E9A23B',
  goldLight: '#F3C277',
  festivalBg: '#3A2C16',
  festivalBorder: '#5A4520',
  festivalText: '#F3C277',
  green: '#B8D9A0',
  success: '#8FD19E',
  successSoft: '#1F3324',
  danger: '#F2B8B5',
  dangerSoft: '#3D1B1A',
  warning: '#F3C277',
  overlay: 'rgba(0, 0, 0, 0.6)',
  skeleton: '#2E2620',
  tints: ['#3A2D25', '#3A2D25', '#3A2D25', '#3A2D25', '#3A2D25'],
};
