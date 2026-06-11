import { describe, it, expect } from 'vitest';
import { detectBrowserLocale } from './locale';

describe('detectBrowserLocale', () => {
  it('returns cn for Chinese accept-language', () => {
    expect(detectBrowserLocale('zh-CN,zh;q=0.9,en;q=0.8')).toBe('cn');
  });
  it('returns en for English accept-language', () => {
    expect(detectBrowserLocale('en-US,en;q=0.9')).toBe('en');
  });
  it('returns cn (default) when undefined', () => {
    expect(detectBrowserLocale(undefined)).toBe('cn');
  });
  it('returns cn (default) for unsupported languages', () => {
    expect(detectBrowserLocale('fr-FR,fr;q=0.9')).toBe('cn');
  });
});
