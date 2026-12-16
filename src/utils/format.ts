import type { AccountCurrency } from '../calculators/forex';
import type { AppLang } from '../i18n/translations';

const CURRENCY_SYMBOLS: Record<AccountCurrency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  RUB: '₽',
};

const INTL_LOCALES: Record<AppLang, string> = {
  ru: 'ru-RU',
  en: 'en-US',
  es: 'es-ES',
};

export function getCurrencySymbol(currency: AccountCurrency): string {
  return CURRENCY_SYMBOLS[currency] ?? currency;
}

export function formatNumber(
  value: number,
  minFractionDigits = 2,
  maxFractionDigits = 2,
  lang: AppLang = 'ru',
): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat(INTL_LOCALES[lang], {
    minimumFractionDigits: minFractionDigits,
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}

export function formatMoney(
  value: number,
  currency: AccountCurrency | 'USDT' = 'USDT',
  lang: AppLang = 'ru',
): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const decimals = abs > 0 && abs < 1 ? 4 : 2;
  const formatted = formatNumber(value, 2, decimals, lang);
  if (currency === 'USDT') {
    return `${formatted} USDT`;
  }
  return `${getCurrencySymbol(currency)}${formatted}`;
}

export function formatLots(value: number, lang: AppLang = 'ru'): string {
  if (!Number.isFinite(value)) return '—';
  return formatNumber(value, 2, 2, lang);
}

export function formatCoins(
  value: number,
  decimals = 4,
  lang: AppLang = 'ru',
): string {
  if (!Number.isFinite(value)) return '—';
  const adaptiveDecimals =
    value > 0 && value < 0.01 ? Math.max(decimals, 6) : decimals;
  return formatNumber(value, 0, adaptiveDecimals, lang);
}

export function formatPrice(
  value: number,
  decimals = 2,
  lang: AppLang = 'ru',
): string {
  if (!Number.isFinite(value)) return '—';
  const adaptive =
    value > 0 && value < 1 ? Math.max(decimals, 4) : decimals;
  return formatNumber(value, 0, adaptive, lang);
}

export function formatPercent(value: number, lang: AppLang = 'ru'): string {
  if (!Number.isFinite(value)) return '—';
  return `${formatNumber(value, 1, 2, lang)}%`;
}
