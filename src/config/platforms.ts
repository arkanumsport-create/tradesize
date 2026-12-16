/**
 * Конфигурация партнёрских платформ (криптобиржи и Форекс-брокеры).
 * Чтобы добавить свои партнёрские / реферальные ссылки, замените
 * значение поля `url` у нужной площадки.
 */

export interface CryptoExchangePlatform {
  id: string;
  name: string;
  tagline: string;
  futuresMakerFee: number;
  futuresTakerFee: number;
  spotMakerFee: number;
  spotTakerFee: number;
  takerFeePercent: number;
  languages: string;
  founded: string;
  brandColor: string;
  url: string;
  ctaLabel: string;
}

export interface ForexBrokerPlatform {
  id: string;
  name: string;
  tagline: string;
  accountTypes: string;
  ecnCommissionPerLot: number;
  languages: string;
  founded: string;
  brandColor: string;
  url: string;
  ctaLabel: string;
}

export const CRYPTO_EXCHANGES: CryptoExchangePlatform[] = [
  {
    id: 'binance',
    name: 'Binance',
    tagline:
      'Крупнейшая криптобиржа мира, максимальная ликвидность (Spot и Futures)',
    futuresMakerFee: 0.02,
    futuresTakerFee: 0.05,
    spotMakerFee: 0.1,
    spotTakerFee: 0.1,
    takerFeePercent: 0.05,
    languages: 'RU · EN · ES',
    founded: '2017',
    brandColor: '#F0B90B',
    url: 'https://www.binance.com/',
    ctaLabel: 'Перейти на Binance',
  },
  {
    id: 'bybit',
    name: 'Bybit',
    tagline: 'Удобные USDT-M фьючерсы и спот, стабильный терминал',
    futuresMakerFee: 0.02,
    futuresTakerFee: 0.055,
    spotMakerFee: 0.1,
    spotTakerFee: 0.1,
    takerFeePercent: 0.055,
    languages: 'RU · EN · ES',
    founded: '2018',
    brandColor: '#F7A600',
    url: 'https://www.bybit.com/',
    ctaLabel: 'Перейти на Bybit',
  },
  {
    id: 'okx',
    name: 'OKX',
    tagline: 'Надёжная мировая биржа с Proof of Reserves и низкими комиссиями',
    futuresMakerFee: 0.02,
    futuresTakerFee: 0.05,
    spotMakerFee: 0.08,
    spotTakerFee: 0.1,
    takerFeePercent: 0.05,
    languages: 'RU · EN · ES',
    founded: '2017',
    brandColor: '#38BDF8',
    url: 'https://www.okx.com/',
    ctaLabel: 'Перейти на OKX',
  },
];

export const FOREX_BROKERS: ForexBrokerPlatform[] = [
  {
    id: 'roboforex',
    name: 'RoboForex',
    tagline:
      'Центовые, Pro и ECN-счета, MetaTrader 4/5 и R StocksTrader',
    accountTypes: 'Cent · Pro · ECN',
    ecnCommissionPerLot: 4,
    languages: 'RU · EN · ES',
    founded: '2009',
    brandColor: '#1D8BFF',
    url: 'https://www.roboforex.com/',
    ctaLabel: 'Перейти',
  },
  {
    id: 'amarkets',
    name: 'AMarkets',
    tagline:
      'Быстрое рыночное исполнение, ECN и Standard счета, MT4/MT5',
    accountTypes: 'Standard · ECN',
    ecnCommissionPerLot: 5,
    languages: 'RU · EN · ES',
    founded: '2007',
    brandColor: '#FACC15',
    url: 'https://www.amarkets.com/',
    ctaLabel: 'Перейти',
  },
  {
    id: 'exness',
    name: 'Exness',
    tagline:
      'Крупнейший международный брокер, узкие спреды и мгновенный вывод',
    accountTypes: 'Standard · Raw · Zero',
    ecnCommissionPerLot: 7,
    languages: 'RU · EN · ES · LATAM',
    founded: '2008',
    brandColor: '#FFCF01',
    url: 'https://www.exness.com/',
    ctaLabel: 'Перейти',
  },
];

export function getCryptoExchangeById(
  id: string | null | undefined,
): CryptoExchangePlatform | undefined {
  return CRYPTO_EXCHANGES.find((ex) => ex.id === id);
}

export function getForexBrokerById(
  id: string | null | undefined,
): ForexBrokerPlatform | undefined {
  return FOREX_BROKERS.find((b) => b.id === id);
}
