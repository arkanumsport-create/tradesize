import type { AccountCurrency } from '../calculators/forex';

const CURRENCY_SYMBOLS: Record<AccountCurrency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  RUB: '₽',
};

export function getCurrencySymbol(currency: AccountCurrency): string {
  return CURRENCY_SYMBOLS[currency] ?? currency;
}

export function formatNumber(
  value: number,
  minFractionDigits = 2,
  maxFractionDigits = 2,
): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: minFractionDigits,
    maximumFractionDigits: maxFractionDigits,
  }).format(value);
}

export function formatMoney(
  value: number,
  currency: AccountCurrency | 'USDT' = 'USDT',
): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const decimals = abs > 0 && abs < 1 ? 4 : 2;
  const formatted = formatNumber(value, 2, decimals);
  if (currency === 'USDT') {
    return `${formatted} USDT`;
  }
  return `${getCurrencySymbol(currency)}${formatted}`;
}

export function formatLots(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return formatNumber(value, 2, 2);
}

export function formatCoins(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) return '—';
  const adaptiveDecimals =
    value > 0 && value < 0.01 ? Math.max(decimals, 6) : decimals;
  return formatNumber(value, 0, adaptiveDecimals);
}

export function formatPrice(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const adaptive =
    value > 0 && value < 1 ? Math.max(decimals, 4) : decimals;
  return formatNumber(value, 0, adaptive);
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return '—';
  return `${formatNumber(value, 1, 2)}%`;
}
