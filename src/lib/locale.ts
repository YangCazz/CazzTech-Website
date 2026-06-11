import { DEFAULT_LOCALE, type Locale } from '../i18n/locales';

export function detectBrowserLocale(acceptLanguage?: string): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const lowered = acceptLanguage.toLowerCase();
  if (lowered.startsWith('zh') || lowered.includes(',zh')) return 'cn';
  if (lowered.startsWith('en') || lowered.includes(',en')) return 'en';
  return DEFAULT_LOCALE;
}
