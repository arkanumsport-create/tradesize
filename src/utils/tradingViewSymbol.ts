const CRYPTO_EXCHANGE_PREFIX: Record<string, string> = {
  binance: 'BINANCE',
  bybit: 'BYBIT',
  okx: 'OKX',
};

const FOREX_SPECIAL_SYMBOLS: Record<string, string> = {
  XAUUSD: 'OANDA:XAUUSD',
  XAGUSD: 'OANDA:XAGUSD',
  US30: 'TVC:DJI',
  NAS100: 'NASDAQ:NDX',
  SPX500: 'SP:SPX',
};

export function getCryptoTradingViewSymbol(
  pairId: string,
  customSymbol?: string,
  exchangeId?: string | null,
): string {
  const prefix =
    (exchangeId && CRYPTO_EXCHANGE_PREFIX[exchangeId]) || 'BINANCE';

  if (pairId === 'CUSTOM') {
    const clean = (customSymbol ?? '')
      .replace(/[\s/\-_:]/g, '')
      .toUpperCase();
    return `${prefix}:${clean.length >= 4 ? clean : 'BTCUSDT'}`;
  }

  return `${prefix}:${pairId}`;
}

export function getForexTradingViewSymbol(
  instrumentId: string,
  customSymbol?: string,
): string {
  if (FOREX_SPECIAL_SYMBOLS[instrumentId]) {
    return FOREX_SPECIAL_SYMBOLS[instrumentId];
  }

  if (instrumentId === 'CUSTOM') {
    const clean = (customSymbol ?? '')
      .replace(/[\s/\-_:]/g, '')
      .toUpperCase();
    return `FX:${clean.length >= 4 ? clean : 'EURUSD'}`;
  }

  return `FX:${instrumentId}`;
}
