import { describe, expect, it } from 'vitest';
import { CRYPTO_EXCHANGES, FOREX_BROKERS } from '../../config/platforms';
import { TRANSLATIONS } from '../../i18n/translations';
import {
  getCryptoTradingViewSymbol,
  getForexTradingViewSymbol,
} from '../../utils/tradingViewSymbol';
import { calculateCryptoPosition } from '../crypto';
import { calculateForexLot } from '../forex';

describe('Forex lot calculator', () => {
  it('calculates EUR/USD standard lots accurately in pips mode', () => {
    const res = calculateForexLot({
      accountCurrency: 'USD',
      balance: 10000,
      riskMode: 'percent',
      riskPercent: 1,
      riskFixed: 100,
      instrumentId: 'EURUSD',
      slMode: 'pips',
      stopLossPips: 25,
      entryPrice: 1.085,
      stopLossPrice: 1.0825,
      leverage: 100,
    });

    expect(res.valid).toBe(true);
    expect(res.riskAmount).toBeCloseTo(100, 6);
    expect(res.pipValuePerStandardLot).toBeCloseTo(10, 6);
    expect(res.standardLots).toBeCloseTo(0.4, 4);
    expect(res.miniLots).toBeCloseTo(4, 3);
    expect(res.microLots).toBeCloseTo(40, 2);
    expect(res.units).toBeCloseTo(40000, 1);
    expect(res.pipValueForPosition).toBeCloseTo(4, 4);
  });

  it('calculates USD/JPY pip value and lot size using current pair price', () => {
    const res = calculateForexLot({
      accountCurrency: 'USD',
      balance: 10000,
      riskMode: 'percent',
      riskPercent: 1,
      riskFixed: 100,
      instrumentId: 'USDJPY',
      slMode: 'pips',
      stopLossPips: 50,
      entryPrice: 150,
      stopLossPrice: 149.5,
      currentPrice: 150,
      leverage: 100,
    });

    expect(res.valid).toBe(true);
    // 100000 * 0.01 / 150 = 6.6667 USD per pip per lot
    expect(res.pipValuePerStandardLot).toBeCloseTo(6.6667, 3);
    // 100 / (50 * 6.6667) = 0.30 standard lots
    expect(res.standardLots).toBeCloseTo(0.3, 4);
  });

  it('calculates XAU/USD in price mode with Take Profit R:R', () => {
    const res = calculateForexLot({
      accountCurrency: 'USD',
      balance: 5000,
      riskMode: 'percent',
      riskPercent: 2,
      riskFixed: 100,
      instrumentId: 'XAUUSD',
      slMode: 'price',
      stopLossPips: 100,
      entryPrice: 2650,
      stopLossPrice: 2640,
      takeProfitPrice: 2675,
      leverage: 100,
    });

    expect(res.valid).toBe(true);
    expect(res.direction).toBe('long');
    expect(res.stopLossPips).toBeCloseTo(100, 4);
    expect(res.pipValuePerStandardLot).toBeCloseTo(10, 4);
    expect(res.standardLots).toBeCloseTo(0.1, 4);
    expect(res.tpPips).toBeCloseTo(250, 4);
    expect(res.rrRatio).toBeCloseTo(2.5, 4);
    expect(res.potentialProfit).toBeCloseTo(250, 2);
  });

  it('calculates cross pair EUR/GBP with custom GBP/USD quote rate', () => {
    const res = calculateForexLot({
      accountCurrency: 'USD',
      balance: 10000,
      riskMode: 'fixed',
      riskPercent: 1,
      riskFixed: 127,
      instrumentId: 'EURGBP',
      slMode: 'pips',
      stopLossPips: 20,
      entryPrice: 0.854,
      stopLossPrice: 0.852,
      quoteToAccountRate: 1.27,
      leverage: 100,
    });

    expect(res.valid).toBe(true);
    expect(res.pipValuePerStandardLot).toBeCloseTo(12.7, 4);
    expect(res.standardLots).toBeCloseTo(0.5, 4);
  });

  it('returns error on invalid inputs without NaN', () => {
    const res = calculateForexLot({
      accountCurrency: 'USD',
      balance: 0,
      riskMode: 'percent',
      riskPercent: 1,
      riskFixed: 100,
      instrumentId: 'EURUSD',
      slMode: 'pips',
      stopLossPips: 0,
      entryPrice: 1.085,
      stopLossPrice: 1.085,
      leverage: 100,
    });

    expect(res.valid).toBe(false);
    expect(res.error).toBeTruthy();
    expect(Number.isNaN(res.standardLots)).toBe(false);
  });
});

describe('Crypto position calculator', () => {
  it('calculates BTC/USDT Futures Long accurately without fees', () => {
    const res = calculateCryptoPosition({
      marketType: 'futures',
      pairId: 'BTCUSDT',
      deposit: 1000,
      riskMode: 'percent',
      riskPercent: 2,
      riskFixed: 20,
      direction: 'long',
      entryPrice: 90000,
      slInputType: 'price',
      stopLossPrice: 88200,
      stopLossPercent: 2,
      takeProfitPrice: 95400,
      leverage: 10,
      includeFees: false,
      feePercent: 0.05,
    });

    expect(res.valid).toBe(true);
    expect(res.riskAmount).toBeCloseTo(20, 6);
    expect(res.stopLossPercent).toBeCloseTo(2, 4);
    expect(res.positionValueUsdt).toBeCloseTo(1000, 2);
    expect(res.positionSizeCoins).toBeCloseTo(1000 / 90000, 6);
    expect(res.requiredMargin).toBeCloseTo(100, 2);
    expect(res.marginPercentOfDeposit).toBeCloseTo(10, 2);
    expect(res.netProfit).toBeCloseTo(60, 2);
    expect(res.rrRatio).toBeCloseTo(3, 2);
  });

  it('keeps total SL loss including entry+exit fees equal to exact riskAmount', () => {
    const res = calculateCryptoPosition({
      marketType: 'futures',
      pairId: 'ETHUSDT',
      deposit: 2000,
      riskMode: 'fixed',
      riskPercent: 1,
      riskFixed: 50,
      direction: 'long',
      entryPrice: 3000,
      slInputType: 'percent',
      stopLossPrice: 0,
      stopLossPercent: 2,
      leverage: 10,
      includeFees: true,
      feePercent: 0.05,
    });

    expect(res.valid).toBe(true);
    const priceLoss = res.positionSizeCoins * (3000 - res.stopLossPrice);
    const totalLossAtSl = priceLoss + res.estimatedSlFees;
    expect(totalLossAtSl).toBeCloseTo(50, 6);
  });

  it('detects liquidation before Stop Loss on high leverage Short', () => {
    const res = calculateCryptoPosition({
      marketType: 'futures',
      pairId: 'SOLUSDT',
      deposit: 1000,
      riskMode: 'percent',
      riskPercent: 1,
      riskFixed: 10,
      direction: 'short',
      entryPrice: 200,
      slInputType: 'percent',
      stopLossPrice: 0,
      stopLossPercent: 2,
      leverage: 100,
      includeFees: true,
      feePercent: 0.05,
    });

    expect(res.valid).toBe(true);
    expect(res.warnings.some((w) => w.code === 'liquidation_before_sl')).toBe(true);
  });

  it('warns when Spot position exceeds available deposit', () => {
    const res = calculateCryptoPosition({
      marketType: 'spot',
      pairId: 'BTCUSDT',
      deposit: 500,
      riskMode: 'percent',
      riskPercent: 5,
      riskFixed: 25,
      direction: 'long',
      entryPrice: 90000,
      slInputType: 'percent',
      stopLossPrice: 0,
      stopLossPercent: 1,
      leverage: 1,
      includeFees: false,
      feePercent: 0.05,
    });

    expect(res.valid).toBe(true);
    expect(res.positionValueUsdt).toBeCloseTo(2500, 1);
    expect(res.warnings.some((w) => w.code === 'margin_exceeded')).toBe(true);
  });

  it('rejects Long Stop Loss above entry price', () => {
    const res = calculateCryptoPosition({
      marketType: 'futures',
      pairId: 'BTCUSDT',
      deposit: 1000,
      riskMode: 'percent',
      riskPercent: 1,
      riskFixed: 10,
      direction: 'long',
      entryPrice: 90000,
      slInputType: 'price',
      stopLossPrice: 91000,
      stopLossPercent: 1,
      leverage: 10,
      includeFees: true,
      feePercent: 0.05,
    });

    expect(res.valid).toBe(false);
    expect(res.error).toContain('ниже');
  });
});

describe('Partner platforms config', () => {
  it('defines 3 crypto exchanges (Binance, Bybit, OKX) with valid taker fees and URLs', () => {
    expect(CRYPTO_EXCHANGES).toHaveLength(3);
    expect(CRYPTO_EXCHANGES.map((e) => e.id)).toEqual([
      'binance',
      'bybit',
      'okx',
    ]);
    for (const ex of CRYPTO_EXCHANGES) {
      expect(ex.takerFeePercent).toBeGreaterThan(0);
      expect(ex.url.startsWith('https://')).toBe(true);
    }
  });

  it('defines 3 Forex brokers (RoboForex, AMarkets, Exness) with valid URLs', () => {
    expect(FOREX_BROKERS).toHaveLength(3);
    expect(FOREX_BROKERS.map((b) => b.id)).toEqual([
      'roboforex',
      'amarkets',
      'exness',
    ]);
    for (const broker of FOREX_BROKERS) {
      expect(broker.url.startsWith('https://')).toBe(true);
    }
  });
});

describe('TradingView symbol mapping', () => {
  it('maps crypto pairs and active exchange prefixes cleanly', () => {
    expect(getCryptoTradingViewSymbol('BTCUSDT', '', 'binance')).toBe(
      'BINANCE:BTCUSDT',
    );
    expect(getCryptoTradingViewSymbol('ETHUSDT', '', 'bybit')).toBe(
      'BYBIT:ETHUSDT',
    );
    expect(getCryptoTradingViewSymbol('SOLUSDT', '', 'okx')).toBe(
      'OKX:SOLUSDT',
    );
    expect(getCryptoTradingViewSymbol('CUSTOM', 'avax/usdt', 'bybit')).toBe(
      'BYBIT:AVAXUSDT',
    );
  });

  it('maps Forex pairs, metals, indices, and custom tickers', () => {
    expect(getForexTradingViewSymbol('EURUSD')).toBe('FX:EURUSD');
    expect(getForexTradingViewSymbol('XAUUSD')).toBe('OANDA:XAUUSD');
    expect(getForexTradingViewSymbol('US30')).toBe('TVC:DJI');
    expect(getForexTradingViewSymbol('NAS100')).toBe('NASDAQ:NDX');
    expect(getForexTradingViewSymbol('CUSTOM', 'usd/mxn')).toBe('FX:USDMXN');
  });
});

describe('Asymmetric Maker/Taker & ECN commission accuracy', () => {
  it('calculates exact SL loss with asymmetric Crypto Maker entry and Taker exit fees', () => {
    const res = calculateCryptoPosition({
      marketType: 'futures',
      pairId: 'BTCUSDT',
      deposit: 2000,
      riskMode: 'fixed',
      riskPercent: 1,
      riskFixed: 40,
      direction: 'long',
      entryPrice: 90000,
      slInputType: 'price',
      stopLossPrice: 88200,
      stopLossPercent: 2,
      leverage: 10,
      includeFees: true,
      feePercent: 0.055,
      entryFeePercent: 0.02,
      exitFeePercent: 0.055,
    });

    expect(res.valid).toBe(true);
    const priceLoss = res.positionSizeCoins * (90000 - 88200);
    expect(priceLoss + res.estimatedSlFees).toBeCloseTo(40, 6);
  });

  it('includes Forex ECN round-trip commission per lot in total SL risk', () => {
    const res = calculateForexLot({
      accountCurrency: 'USD',
      balance: 10000,
      riskMode: 'fixed',
      riskPercent: 1,
      riskFixed: 100,
      instrumentId: 'EURUSD',
      slMode: 'pips',
      stopLossPips: 25,
      entryPrice: 1.085,
      stopLossPrice: 1.0825,
      leverage: 100,
      commissionPerLot: 7,
    });

    expect(res.valid).toBe(true);
    const totalLossAtSl =
      res.standardLots * res.stopLossPips * res.pipValuePerStandardLot +
      res.estimatedCommission;
    expect(totalLossAtSl).toBeCloseTo(100, 6);
    expect(res.standardLots).toBeCloseTo(100 / (25 * 10 + 7), 5);
  });
});

describe('Trilingual i18n (RU / EN / ES)', () => {
  it('provides complete non-empty translations for ru, en, and es', () => {
    for (const lang of ['ru', 'en', 'es'] as const) {
      const dict = TRANSLATIONS[lang];
      expect(dict.brandSubtitle.length).toBeGreaterThan(0);
      expect(dict.footerDevelopedBy.length).toBeGreaterThan(0);
      expect(dict.footerFor.length).toBeGreaterThan(0);
      expect(dict.cryptoWarnings.liquidation_before_sl.length).toBeGreaterThan(0);
      expect(dict.forexWarnings.below_min_lot.length).toBeGreaterThan(0);
    }
  });
});
