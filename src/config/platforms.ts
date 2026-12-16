/**
 * Конфигурация партнёрских платформ (криптобиржи и Форекс-брокеры).
 * Чтобы добавить свои партнёрские / реферальные ссылки, просто замените
 * значение поля `url` у нужной площадки.
 */

export interface CryptoExchangePlatform {
  id: string;
  name: string;
  tagline: string;
  takerFeePercent: number;
  languages: string;
  founded: string;
  url: string;
  ctaLabel: string;
}

export interface ForexBrokerPlatform {
  id: string;
  name: string;
  tagline: string;
  accountTypes: string;
  languages: string;
  founded: string;
  url: string;
  ctaLabel: string;
}

export const CRYPTO_EXCHANGES: CryptoExchangePlatform[] = [
  {
    id: 'binance',
    name: 'Binance',
    tagline:
      'Крупнейшая криптобиржа мира, максимальная ликвидность (Spot и Futures)',
    takerFeePercent: 0.05,
    languages: 'RU · EN · ES',
    founded: '2017',
    url: 'https://www.binance.com/',
    ctaLabel: 'Перейти на Binance',
  },
  {
    id: 'bybit',
    name: 'Bybit',
    tagline: 'Удобные USDT-M фьючерсы и спот, стабильный терминал',
    takerFeePercent: 0.055,
    languages: 'RU · EN · ES',
    founded: '2018',
    url: 'https://www.bybit.com/',
    ctaLabel: 'Перейти на Bybit',
  },
  {
    id: 'okx',
    name: 'OKX',
    tagline: 'Надёжная мировая биржа с Proof of Reserves и низкими комиссиями',
    takerFeePercent: 0.05,
    languages: 'RU · EN · ES',
    founded: '2017',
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
    languages: 'RU · EN · ES',
    founded: '2009',
    url: 'https://www.roboforex.com/',
    ctaLabel: 'Перейти к брокеру',
  },
  {
    id: 'amarkets',
    name: 'AMarkets',
    tagline:
      'Быстрое рыночное исполнение, ECN и Standard счета, MT4/MT5',
    accountTypes: 'Standard · ECN',
    languages: 'RU · EN · ES',
    founded: '2007',
    url: 'https://www.amarkets.com/',
    ctaLabel: 'Перейти к брокеру',
  },
  {
    id: 'exness',
    name: 'Exness',
    tagline:
      'Крупнейший международный брокер, узкие спреды и мгновенный вывод',
    accountTypes: 'Standard · Raw · Zero',
    languages: 'RU · EN · ES · LATAM',
    founded: '2008',
    url: 'https://www.exness.com/',
    ctaLabel: 'Перейти к брокеру',
  },
];
