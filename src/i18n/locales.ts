export const LOCALES = ['cn', 'en'] as const;
export type Locale = typeof LOCALES[number];
export const DEFAULT_LOCALE: Locale = 'cn';

export const LOCALE_LABELS: Record<Locale, string> = {
  cn: '中文',
  en: 'English',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
