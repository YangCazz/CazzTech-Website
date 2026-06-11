import { DEFAULT_LOCALE, isLocale, type Locale } from './locales';

export function getLocaleFromUrl(url: URL): Locale {
  const [, first] = url.pathname.split('/');
  return isLocale(first) ? first : DEFAULT_LOCALE;
}

export function switchLocaleUrl(currentPath: string, target: Locale): string {
  const parts = currentPath.split('/');
  if (parts.length >= 2 && isLocale(parts[1])) {
    parts[1] = target;
    return parts.join('/');
  }
  return `/${target}${currentPath}`;
}

export function localizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return `/${locale}/`;
  return `/${locale}${normalized}`;
}
