import { describe, it, expect } from 'vitest';
import { getLocaleFromUrl, switchLocaleUrl, localizedPath } from './utils';

describe('getLocaleFromUrl', () => {
  it('extracts cn from /cn/anything', () => {
    expect(getLocaleFromUrl(new URL('https://x.com/cn/products'))).toBe('cn');
  });
  it('extracts en from /en/anything', () => {
    expect(getLocaleFromUrl(new URL('https://x.com/en/about'))).toBe('en');
  });
  it('returns default cn when no locale prefix', () => {
    expect(getLocaleFromUrl(new URL('https://x.com/anything'))).toBe('cn');
  });
});

describe('switchLocaleUrl', () => {
  it('switches /cn/products to /en/products', () => {
    expect(switchLocaleUrl('/cn/products', 'en')).toBe('/en/products');
  });
  it('switches /en/about to /cn/about', () => {
    expect(switchLocaleUrl('/en/about', 'cn')).toBe('/cn/about');
  });
  it('handles nested paths', () => {
    expect(switchLocaleUrl('/cn/products/cazz-segmentator', 'en')).toBe('/en/products/cazz-segmentator');
  });
  it('handles trailing slash', () => {
    expect(switchLocaleUrl('/cn/', 'en')).toBe('/en/');
  });
});

describe('localizedPath', () => {
  it('prefixes relative path with locale', () => {
    expect(localizedPath('cn', '/about')).toBe('/cn/about');
  });
  it('handles root path', () => {
    expect(localizedPath('en', '/')).toBe('/en/');
  });
});
