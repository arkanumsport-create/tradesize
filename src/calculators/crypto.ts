export type CryptoMarketType = 'futures' | 'spot';
export type TradeDirection = 'long' | 'short';
export type SlInputType = 'price' | 'percent';
export type CryptoRiskMode = 'percent' | 'fixed';

export interface CryptoPairPreset {
  id: string;
  symbol: string;
  coin: string;
  defaultPrice: number;
  priceDecimals: number;
  qtyDecimals: number;
}

export interface CryptoWarning {
  code: 'liquidation_before_sl' | 'margin_exceeded' | 'high_risk';
  message: string;
}

export interface CryptoTargetRow {
  ratioLabel: string;
  ratio: number;
  tpPrice: number;
  tpPercent: number;
  netProfit: number;
  roePercent: number;
}

export interface CryptoInput {
  marketType: CryptoMarketType;
  pairId: string;
  customSymbol?: string;
  deposit: number;
  riskMode: CryptoRiskMode;
  riskPercent: number;
  riskFixed: number;
  direction: TradeDirection;
  entryPrice: number;
  slInputType: SlInputType;
  stopLossPrice: number;
  stopLossPercent: number;
  takeProfitPrice?: number | null;
  leverage: number;
  includeFees: boolean;
  feePercent: number;
  entryFeePercent?: number;
  exitFeePercent?: number;
}

export interface CryptoResult {
  valid: boolean;
  error?: string;
  symbol: string;
  coin: string;
  marketType: CryptoMarketType;
  direction: TradeDirection;
  riskAmount: number;
  riskPercentEffective: number;
  stopLossPrice: number;
  stopLossPercent: number;
  priceDiff: number;
  positionSizeCoins: number;
  positionValueUsdt: number;
  requiredMargin: number;
  marginPercentOfDeposit: number;
  estimatedSlFees: number;
  liquidationPrice: number | null;
  recommendedMaxLeverage: number;
  tpPercent: number | null;
  grossProfit: number | null;
  tpFees: number | null;
  netProfit: number | null;
  rrRatio: number | null;
  roePercent: number | null;
  targets: CryptoTargetRow[];
  warnings: CryptoWarning[];
}

export const CRYPTO_PRESETS: CryptoPairPreset[] = [
  {
    id: 'BTCUSDT',
    symbol: 'BTC/USDT',
    coin: 'BTC',
    defaultPrice: 90000,
    priceDecimals: 2,
    qtyDecimals: 4,
  },
  {
    id: 'ETHUSDT',
    symbol: 'ETH/USDT',
    coin: 'ETH',
    defaultPrice: 3200,
    priceDecimals: 2,
    qtyDecimals: 3,
  },
  {
    id: 'SOLUSDT',
    symbol: 'SOL/USDT',
    coin: 'SOL',
    defaultPrice: 210,
    priceDecimals: 2,
    qtyDecimals: 2,
  },
  {
    id: 'BNBUSDT',
    symbol: 'BNB/USDT',
    coin: 'BNB',
    defaultPrice: 680,
    priceDecimals: 2,
    qtyDecimals: 3,
  },
  {
    id: 'XRPUSDT',
    symbol: 'XRP/USDT',
    coin: 'XRP',
    defaultPrice: 2.35,
    priceDecimals: 4,
    qtyDecimals: 1,
  },
  {
    id: 'TONUSDT',
    symbol: 'TON/USDT',
    coin: 'TON',
    defaultPrice: 5.6,
    priceDecimals: 3,
    qtyDecimals: 1,
  },
  {
    id: 'CUSTOM',
    symbol: 'COIN/USDT',
    coin: 'COIN',
    defaultPrice: 100,
    priceDecimals: 4,
    qtyDecimals: 3,
  },
];

export function getCryptoPresetById(id: string): CryptoPairPreset {
  return CRYPTO_PRESETS.find((item) => item.id === id) ?? CRYPTO_PRESETS[0];
}

function invalidCryptoResult(
  symbol: string,
  coin: string,
  marketType: CryptoMarketType,
  direction: TradeDirection,
  error: string,
): CryptoResult {
  return {
    valid: false,
    error,
    symbol,
    coin,
    marketType,
    direction,
    riskAmount: 0,
    riskPercentEffective: 0,
    stopLossPrice: 0,
    stopLossPercent: 0,
    priceDiff: 0,
    positionSizeCoins: 0,
    positionValueUsdt: 0,
    requiredMargin: 0,
    marginPercentOfDeposit: 0,
    estimatedSlFees: 0,
    liquidationPrice: null,
    recommendedMaxLeverage: 1,
    tpPercent: null,
    grossProfit: null,
    tpFees: null,
    netProfit: null,
    rrRatio: null,
    roePercent: null,
    targets: [],
    warnings: [],
  };
}

export function calculateCryptoPosition(input: CryptoInput): CryptoResult {
  const preset = getCryptoPresetById(input.pairId);
  const rawSymbol =
    preset.id === 'CUSTOM' && input.customSymbol?.trim()
      ? input.customSymbol.trim().toUpperCase()
      : preset.symbol;
  const coin =
    preset.id === 'CUSTOM' && input.customSymbol?.trim()
      ? rawSymbol.split('/')[0] || 'COIN'
      : preset.coin;

  const effectiveDirection: TradeDirection =
    input.marketType === 'spot' ? 'long' : input.direction;

  if (!Number.isFinite(input.deposit) || input.deposit <= 0) {
    return invalidCryptoResult(
      rawSymbol,
      coin,
      input.marketType,
      effectiveDirection,
      'Укажите корректный депозит (> 0 USDT).',
    );
  }

  const riskAmount =
    input.riskMode === 'percent'
      ? (input.deposit * input.riskPercent) / 100
      : input.riskFixed;

  if (!Number.isFinite(riskAmount) || riskAmount <= 0) {
    return invalidCryptoResult(
      rawSymbol,
      coin,
      input.marketType,
      effectiveDirection,
      'Укажите корректный риск на сделку (> 0).',
    );
  }

  if (!Number.isFinite(input.entryPrice) || input.entryPrice <= 0) {
    return invalidCryptoResult(
      rawSymbol,
      coin,
      input.marketType,
      effectiveDirection,
      'Укажите корректную цену входа (> 0).',
    );
  }

  const leverage =
    input.marketType === 'spot'
      ? 1
      : Math.max(1, Math.min(200, input.leverage));

  if (!Number.isFinite(leverage) || leverage < 1) {
    return invalidCryptoResult(
      rawSymbol,
      coin,
      input.marketType,
      effectiveDirection,
      'Плечо должно быть не меньше 1x.',
    );
  }

  let stopLossPrice = input.stopLossPrice;
  if (input.slInputType === 'percent') {
    if (
      !Number.isFinite(input.stopLossPercent) ||
      input.stopLossPercent <= 0 ||
      input.stopLossPercent >= 100
    ) {
      return invalidCryptoResult(
        rawSymbol,
        coin,
        input.marketType,
        effectiveDirection,
        'Процент стоп-лосса должен быть в пределах от 0.01% до 99.9%.',
      );
    }
    stopLossPrice =
      effectiveDirection === 'long'
        ? input.entryPrice * (1 - input.stopLossPercent / 100)
        : input.entryPrice * (1 + input.stopLossPercent / 100);
  }

  if (!Number.isFinite(stopLossPrice) || stopLossPrice <= 0) {
    return invalidCryptoResult(
      rawSymbol,
      coin,
      input.marketType,
      effectiveDirection,
      'Укажите корректный Stop Loss (> 0).',
    );
  }

  if (effectiveDirection === 'long' && stopLossPrice >= input.entryPrice) {
    return invalidCryptoResult(
      rawSymbol,
      coin,
      input.marketType,
      effectiveDirection,
      'Для Long позиции Stop Loss должен быть строго ниже цены входа.',
    );
  }

  if (effectiveDirection === 'short' && stopLossPrice <= input.entryPrice) {
    return invalidCryptoResult(
      rawSymbol,
      coin,
      input.marketType,
      effectiveDirection,
      'Для Short позиции Stop Loss должен быть строго выше цены входа.',
    );
  }

  const priceDiff = Math.abs(input.entryPrice - stopLossPrice);
  const stopLossPercent = (priceDiff / input.entryPrice) * 100;
  const rawEntryFee =
    input.entryFeePercent !== undefined ? input.entryFeePercent : input.feePercent;
  const rawExitFee =
    input.exitFeePercent !== undefined ? input.exitFeePercent : input.feePercent;
  const entryFeeRate =
    input.includeFees && Number.isFinite(rawEntryFee) && rawEntryFee > 0
      ? rawEntryFee / 100
      : 0;
  const exitFeeRate =
    input.includeFees && Number.isFinite(rawExitFee) && rawExitFee > 0
      ? rawExitFee / 100
      : 0;

  const lossPerCoin =
    priceDiff + input.entryPrice * entryFeeRate + stopLossPrice * exitFeeRate;
  const positionSizeCoins = riskAmount / lossPerCoin;
  const positionValueUsdt = positionSizeCoins * input.entryPrice;
  const estimatedSlFees =
    positionSizeCoins *
    (input.entryPrice * entryFeeRate + stopLossPrice * exitFeeRate);

  const requiredMargin =
    input.marketType === 'spot'
      ? positionValueUsdt
      : positionValueUsdt / leverage;
  const marginPercentOfDeposit = (requiredMargin / input.deposit) * 100;
  const riskPercentEffective = (riskAmount / input.deposit) * 100;

  const mmr = 0.005;
  const liquidationPrice =
    input.marketType === 'futures'
      ? effectiveDirection === 'long'
        ? Math.max(0, input.entryPrice * (1 - 1 / leverage + mmr))
        : input.entryPrice * (1 + 1 / leverage - mmr)
      : null;

  const recommendedMaxLeverage = Math.max(
    1,
    Math.floor(1 / (stopLossPercent / 100 + 0.01)),
  );

  let tpPercent: number | null = null;
  let grossProfit: number | null = null;
  let tpFees: number | null = null;
  let netProfit: number | null = null;
  let rrRatio: number | null = null;
  let roePercent: number | null = null;

  if (
    input.takeProfitPrice &&
    Number.isFinite(input.takeProfitPrice) &&
    input.takeProfitPrice > 0
  ) {
    const validTpSide =
      effectiveDirection === 'long'
        ? input.takeProfitPrice > input.entryPrice
        : input.takeProfitPrice < input.entryPrice;

    if (validTpSide) {
      const tpDiff = Math.abs(input.takeProfitPrice - input.entryPrice);
      tpPercent = (tpDiff / input.entryPrice) * 100;
      grossProfit = positionSizeCoins * tpDiff;
      tpFees =
        positionSizeCoins *
        (input.entryPrice * entryFeeRate + input.takeProfitPrice * exitFeeRate);
      netProfit = grossProfit - tpFees;
      rrRatio = netProfit / riskAmount;
      roePercent = requiredMargin > 0 ? (netProfit / requiredMargin) * 100 : 0;
    }
  }

  const targets: CryptoTargetRow[] = [1, 2, 3, 5].map((ratio) => {
    const tpDiff = priceDiff * ratio;
    const tpPrice =
      effectiveDirection === 'long'
        ? input.entryPrice + tpDiff
        : Math.max(0, input.entryPrice - tpDiff);
    const rowTpPercent = (tpDiff / input.entryPrice) * 100;
    const rowGross = positionSizeCoins * tpDiff;
    const rowFees =
      positionSizeCoins *
      (input.entryPrice * entryFeeRate + tpPrice * exitFeeRate);
    const rowNet = rowGross - rowFees;
    const rowRoe = requiredMargin > 0 ? (rowNet / requiredMargin) * 100 : 0;
    return {
      ratioLabel: `1:${ratio}`,
      ratio,
      tpPrice,
      tpPercent: rowTpPercent,
      netProfit: rowNet,
      roePercent: rowRoe,
    };
  });

  const warnings: CryptoWarning[] = [];
  if (
    liquidationPrice !== null &&
    ((effectiveDirection === 'long' && liquidationPrice >= stopLossPrice) ||
      (effectiveDirection === 'short' && liquidationPrice <= stopLossPrice))
  ) {
    warnings.push({
      code: 'liquidation_before_sl',
      message: `Ликвидация наступит раньше Stop Loss! Снизьте плечо до ${recommendedMaxLeverage}x или ниже.`,
    });
  }

  if (requiredMargin > input.deposit) {
    warnings.push({
      code: 'margin_exceeded',
      message:
        input.marketType === 'spot'
          ? 'Объём позиции превышает доступный депозит на споте. Уменьшите риск или расширьте стоп.'
          : 'Необходимая маржа превышает депозит. Увеличьте плечо или уменьшите риск.',
    });
  }

  if (riskPercentEffective > 5) {
    warnings.push({
      code: 'high_risk',
      message: `Высокий риск на сделку (${riskPercentEffective.toFixed(1)}% от депозита). Рекомендуется 0.5–2%.`,
    });
  }

  return {
    valid: true,
    symbol: rawSymbol,
    coin,
    marketType: input.marketType,
    direction: effectiveDirection,
    riskAmount,
    riskPercentEffective,
    stopLossPrice,
    stopLossPercent,
    priceDiff,
    positionSizeCoins,
    positionValueUsdt,
    requiredMargin,
    marginPercentOfDeposit,
    estimatedSlFees,
    liquidationPrice,
    recommendedMaxLeverage,
    tpPercent,
    grossProfit,
    tpFees,
    netProfit,
    rrRatio,
    roePercent,
    targets,
    warnings,
  };
}
