import type { Language } from '../data/translations';

export function formatUSD(amount: number, lang: Language = 'en'): string {
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  if (amount >= 1_000_000_000) {
    return `$${(amount / 1_000_000_000).toLocaleString(locale, { maximumFractionDigits: 1 })}B`;
  }
  if (amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toLocaleString(locale, { maximumFractionDigits: 1 })}M`;
  }
  if (amount >= 1_000) {
    return `$${(amount / 1_000).toLocaleString(locale, { maximumFractionDigits: 0 })}K`;
  }
  return `$${amount.toLocaleString(locale)}`;
}

export function formatNumber(value: number, lang: Language = 'en'): string {
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  return value.toLocaleString(locale);
}

export function formatCompact(value: number, lang: Language = 'en'): string {
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value);
}

export function formatDate(dateStr: string, lang: Language = 'en'): string {
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  return new Date(dateStr).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

export function daysUntil(dateStr: string): number {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
