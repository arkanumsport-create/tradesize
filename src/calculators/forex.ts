export type AccountCurrency = 'USD' | 'EUR' | 'GBP' | 'RUB';
export type RiskMode = 'percent' | 'fixed';
export type StopLossInputMode = 'pips' | 'price';
export type ForexCategory =
  | 'majors'
  | 'jpy'
  | 'crosses'
  | 'metals'
  | 'indices'
  | 'custom';

export interface ForexInstrument {
  id: string;
  symbol: string;
  label: string;
  category: ForexCategory;
  base: string;
  quote: string;
  contractSize: number;
  pipSize: number;
  defaultPrice: number;
  priceDecimals: number;
  note?: string;
}

export interface ForexWarning {
  code: 'high_risk' | 'margin_exceeded' | 'below_min_lot';
  message: string;
}

export interface ForexTargetRow {
  ratioLabel: string;
  ratio: number;
  tpPips: number;
  tpPrice: number | null;
  profit: number;
}

export interface ForexInput {
  accountCurrency: AccountCurrency;
  balance: number;
  riskMode: RiskMode;
  riskPercent: number;
  riskFixed: number;
  instrumentId: string;
  slMode: StopLossInputMode;
  stopLossPips: number;
  entryPrice: number;
  stopLossPrice: number;
  takeProfitPrice?: number | null;
  leverage: number;
  commissionPerLot?: number;
  quoteToAccountRate?: number;
  currentPrice?: number;
  customContractSize?: number;
  customPipSize?: number;
  customSymbol?: string;
}

export interface ForexResult {
  valid: boolean;
  error?: string;
  instrumentSymbol: string;
  direction: 'long' | 'short' | 'neutral';
  riskAmount: number;
  riskPercentEffective: number;
  stopLossPips: number;
  pipValuePerStandardLot: number;
  pipValueForPosition: number;
  standardLots: number;
  miniLots: number;
  microLots: number;
  units: number;
  notionalAccount: number;
  requiredMargin: number;
  marginPercent: number;
  estimatedCommission: number;
  tpPips: number | null;
  rrRatio: number | null;
  potentialProfit: number | null;
  targets: ForexTargetRow[];
  warnings: ForexWarning[];
  effectiveQuoteToAccountRate: number;
}

export const FOREX_CATEGORY_LABELS: Record<ForexCategory, string> = {
  majors: 'Мажоры',
  jpy: 'Йеновые пары',
  crosses: 'Кроссы',
  metals: 'Металлы',
  indices: 'Индексы',
  custom: 'Свой инструмент',
};

export const FOREX_INSTRUMENTS: ForexInstrument[] = [
  {
    id: 'EURUSD',
    symbol: 'EUR/USD',
    label: 'EUR/USD',
    category: 'majors',
    base: 'EUR',
    quote: 'USD',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 1.085,
    priceDecimals: 5,
  },
  {
    id: 'GBPUSD',
    symbol: 'GBP/USD',
    label: 'GBP/USD',
    category: 'majors',
    base: 'GBP',
    quote: 'USD',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 1.27,
    priceDecimals: 5,
  },
  {
    id: 'AUDUSD',
    symbol: 'AUD/USD',
    label: 'AUD/USD',
    category: 'majors',
    base: 'AUD',
    quote: 'USD',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 0.65,
    priceDecimals: 5,
  },
  {
    id: 'NZDUSD',
    symbol: 'NZD/USD',
    label: 'NZD/USD',
    category: 'majors',
    base: 'NZD',
    quote: 'USD',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 0.59,
    priceDecimals: 5,
  },
  {
    id: 'USDCHF',
    symbol: 'USD/CHF',
    label: 'USD/CHF',
    category: 'majors',
    base: 'USD',
    quote: 'CHF',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 0.885,
    priceDecimals: 5,
  },
  {
    id: 'USDCAD',
    symbol: 'USD/CAD',
    label: 'USD/CAD',
    category: 'majors',
    base: 'USD',
    quote: 'CAD',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 1.4,
    priceDecimals: 5,
  },
  {
    id: 'USDJPY',
    symbol: 'USD/JPY',
    label: 'USD/JPY',
    category: 'jpy',
    base: 'USD',
    quote: 'JPY',
    contractSize: 100000,
    pipSize: 0.01,
    defaultPrice: 150.0,
    priceDecimals: 3,
  },
  {
    id: 'EURJPY',
    symbol: 'EUR/JPY',
    label: 'EUR/JPY',
    category: 'jpy',
    base: 'EUR',
    quote: 'JPY',
    contractSize: 100000,
    pipSize: 0.01,
    defaultPrice: 162.75,
    priceDecimals: 3,
  },
  {
    id: 'GBPJPY',
    symbol: 'GBP/JPY',
    label: 'GBP/JPY',
    category: 'jpy',
    base: 'GBP',
    quote: 'JPY',
    contractSize: 100000,
    pipSize: 0.01,
    defaultPrice: 190.5,
    priceDecimals: 3,
  },
  {
    id: 'AUDJPY',
    symbol: 'AUD/JPY',
    label: 'AUD/JPY',
    category: 'jpy',
    base: 'AUD',
    quote: 'JPY',
    contractSize: 100000,
    pipSize: 0.01,
    defaultPrice: 97.5,
    priceDecimals: 3,
  },
  {
    id: 'EURGBP',
    symbol: 'EUR/GBP',
    label: 'EUR/GBP',
    category: 'crosses',
    base: 'EUR',
    quote: 'GBP',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 0.854,
    priceDecimals: 5,
  },
  {
    id: 'EURCHF',
    symbol: 'EUR/CHF',
    label: 'EUR/CHF',
    category: 'crosses',
    base: 'EUR',
    quote: 'CHF',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 0.96,
    priceDecimals: 5,
  },
  {
    id: 'GBPCAD',
    symbol: 'GBP/CAD',
    label: 'GBP/CAD',
    category: 'crosses',
    base: 'GBP',
    quote: 'CAD',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 1.778,
    priceDecimals: 5,
  },
  {
    id: 'XAUUSD',
    symbol: 'XAU/USD',
    label: 'XAU/USD (Золото)',
    category: 'metals',
    base: 'XAU',
    quote: 'USD',
    contractSize: 100,
    pipSize: 0.1,
    defaultPrice: 2650.0,
    priceDecimals: 2,
    note: '1 пункт = $0.10 цены = $10 за 1 стандартный лот',
  },
  {
    id: 'XAGUSD',
    symbol: 'XAG/USD',
    label: 'XAG/USD (Серебро)',
    category: 'metals',
    base: 'XAG',
    quote: 'USD',
    contractSize: 5000,
    pipSize: 0.01,
    defaultPrice: 31.0,
    priceDecimals: 3,
  },
  {
    id: 'US30',
    symbol: 'US30',
    label: 'US30 (Dow Jones)',
    category: 'indices',
    base: 'US30',
    quote: 'USD',
    contractSize: 1,
    pipSize: 1,
    defaultPrice: 43800,
    priceDecimals: 1,
  },
  {
    id: 'NAS100',
    symbol: 'NAS100',
    label: 'NAS100 (Nasdaq)',
    category: 'indices',
    base: 'NAS100',
    quote: 'USD',
    contractSize: 1,
    pipSize: 1,
    defaultPrice: 21400,
    priceDecimals: 1,
  },
  {
    id: 'SPX500',
    symbol: 'SPX500',
    label: 'SPX500 (S&P 500)',
    category: 'indices',
    base: 'SPX500',
    quote: 'USD',
    contractSize: 1,
    pipSize: 1,
    defaultPrice: 6050,
    priceDecimals: 1,
  },
  {
    id: 'CUSTOM',
    symbol: 'CUSTOM',
    label: 'Свой инструмент',
    category: 'custom',
    base: 'BASE',
    quote: 'USD',
    contractSize: 100000,
    pipSize: 0.0001,
    defaultPrice: 1.0,
    priceDecimals: 5,
  },
];

const USD_TO_CURRENCY: Record<AccountCurrency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.787,
  RUB: 98.0,
};

const CURRENCY_TO_USD: Record<string, number> = {
  USD: 1,
  EUR: 1.085,
  GBP: 1.27,
  CHF: 1.13,
  CAD: 0.714,
  JPY: 1 / 150,
  AUD: 0.65,
  NZD: 0.59,
  RUB: 1 / 98,
  XAU: 2650,
  XAG: 31,
  US30: 43800,
  NAS100: 21400,
  SPX500: 6050,
};

export function getDefaultQuoteToAccountRate(
  instrument: ForexInstrument,
  accountCurrency: AccountCurrency,
  currentPrice?: number,
): number {
  const price =
    currentPrice && currentPrice > 0 ? currentPrice : instrument.defaultPrice;
  if (instrument.quote === accountCurrency) {
    return 1;
  }
  if (instrument.base === accountCurrency && price > 0) {
    return 1 / price;
  }
  const quoteInUsd = CURRENCY_TO_USD[instrument.quote] ?? 1;
  return quoteInUsd * USD_TO_CURRENCY[accountCurrency];
}

export function getInstrumentById(id: string): ForexInstrument {
  return (
    FOREX_INSTRUMENTS.find((item) => item.id === id) ?? FOREX_INSTRUMENTS[0]
  );
}

function invalidForexResult(
  symbol: string,
  error: string,
): ForexResult {
  return {
    valid: false,
    error,
    instrumentSymbol: symbol,
    direction: 'neutral',
    riskAmount: 0,
    riskPercentEffective: 0,
    stopLossPips: 0,
    pipValuePerStandardLot: 0,
    pipValueForPosition: 0,
    standardLots: 0,
    miniLots: 0,
    microLots: 0,
    units: 0,
    notionalAccount: 0,
    requiredMargin: 0,
    marginPercent: 0,
    estimatedCommission: 0,
    tpPips: null,
    rrRatio: null,
    potentialProfit: null,
    targets: [],
    warnings: [],
    effectiveQuoteToAccountRate: 1,
  };
}

export function calculateForexLot(input: ForexInput): ForexResult {
  const instrument = getInstrumentById(input.instrumentId);
  const symbol =
    instrument.id === 'CUSTOM' && input.customSymbol?.trim()
      ? input.customSymbol.trim().toUpperCase()
      : instrument.symbol;

  if (!Number.isFinite(input.balance) || input.balance <= 0) {
    return invalidForexResult(symbol, 'Укажите корректный баланс счёта (> 0).');
  }

  const riskAmount =
    input.riskMode === 'percent' ? (input.balance * input.riskPercent) / 100 : input.riskFixed;

  if (!Number.isFinite(riskAmount) || riskAmount <= 0) {
    return invalidForexResult(symbol, 'Укажите корректный риск на сделку (> 0).');
  }

  if (!Number.isFinite(input.leverage) || input.leverage < 1) {
    return invalidForexResult(symbol, 'Кредитное плечо должно быть не меньше 1.');
  }

  const contractSize =
    instrument.id === 'CUSTOM' && input.customContractSize && input.customContractSize > 0
      ? input.customContractSize
      : instrument.contractSize;

  const pipSize =
    instrument.id === 'CUSTOM' && input.customPipSize && input.customPipSize > 0
      ? input.customPipSize
      : instrument.pipSize;

  if (!Number.isFinite(contractSize) || contractSize <= 0 || !Number.isFinite(pipSize) || pipSize <= 0) {
    return invalidForexResult(symbol, 'Размер контракта и шаг пункта должны быть больше 0.');
  }

  let stopLossPips = 0;
  let direction: 'long' | 'short' | 'neutral' = 'neutral';

  if (input.slMode === 'pips') {
    if (!Number.isFinite(input.stopLossPips) || input.stopLossPips <= 0) {
      return invalidForexResult(symbol, 'Укажите Stop Loss в пунктах (> 0).');
    }
    stopLossPips = input.stopLossPips;
  } else {
    if (
      !Number.isFinite(input.entryPrice) ||
      input.entryPrice <= 0 ||
      !Number.isFinite(input.stopLossPrice) ||
      input.stopLossPrice <= 0
    ) {
      return invalidForexResult(symbol, 'Укажите корректные цену входа и Stop Loss.');
    }
    const diff = Math.abs(input.entryPrice - input.stopLossPrice);
    if (diff <= 0) {
      return invalidForexResult(symbol, 'Цена входа и Stop Loss не могут совпадать.');
    }
    stopLossPips = diff / pipSize;
    direction = input.stopLossPrice < input.entryPrice ? 'long' : 'short';
  }

  const priceForConversion =
    input.slMode === 'price' && input.entryPrice > 0
      ? input.entryPrice
      : input.currentPrice && input.currentPrice > 0
        ? input.currentPrice
        : instrument.defaultPrice;

  let effectiveQuoteToAccountRate = 1;
  if (instrument.id === 'CUSTOM') {
    effectiveQuoteToAccountRate =
      input.quoteToAccountRate && input.quoteToAccountRate > 0
        ? input.quoteToAccountRate
        : 1;
  } else if (instrument.quote === input.accountCurrency) {
    effectiveQuoteToAccountRate = 1;
  } else if (instrument.base === input.accountCurrency) {
    if (!Number.isFinite(priceForConversion) || priceForConversion <= 0) {
      return invalidForexResult(symbol, 'Укажите текущий курс пары (> 0).');
    }
    effectiveQuoteToAccountRate = 1 / priceForConversion;
  } else {
    effectiveQuoteToAccountRate =
      input.quoteToAccountRate && input.quoteToAccountRate > 0
        ? input.quoteToAccountRate
        : getDefaultQuoteToAccountRate(
            instrument,
            input.accountCurrency,
            priceForConversion,
          );
  }

  if (!Number.isFinite(effectiveQuoteToAccountRate) || effectiveQuoteToAccountRate <= 0) {
    return invalidForexResult(symbol, 'Укажите корректный курс конвертации (> 0).');
  }

  const pipValuePerStandardLot =
    contractSize * pipSize * effectiveQuoteToAccountRate;

  if (!Number.isFinite(pipValuePerStandardLot) || pipValuePerStandardLot <= 0) {
    return invalidForexResult(symbol, 'Не удалось рассчитать стоимость пункта.');
  }

  const commissionPerLot =
    input.commissionPerLot &&
    Number.isFinite(input.commissionPerLot) &&
    input.commissionPerLot > 0
      ? input.commissionPerLot
      : 0;

  const lossPerStandardLot =
    stopLossPips * pipValuePerStandardLot + commissionPerLot;

  const standardLots = riskAmount / lossPerStandardLot;
  const miniLots = standardLots * 10;
  const microLots = standardLots * 100;
  const units = standardLots * contractSize;
  const pipValueForPosition = standardLots * pipValuePerStandardLot;
  const estimatedCommission = standardLots * commissionPerLot;
  const riskPercentEffective = (riskAmount / input.balance) * 100;

  // Стоимость 1 лота в валюте счёта для расчёта маржи
  let notionalPerStandardLotAccount = 0;
  if (instrument.id === 'CUSTOM') {
    notionalPerStandardLotAccount =
      contractSize * priceForConversion * effectiveQuoteToAccountRate;
  } else if (instrument.base === input.accountCurrency) {
    notionalPerStandardLotAccount = contractSize;
  } else {
    notionalPerStandardLotAccount =
      contractSize * priceForConversion * effectiveQuoteToAccountRate;
  }

  const notionalAccount = standardLots * notionalPerStandardLotAccount;
  const requiredMargin = notionalAccount / input.leverage;
  const marginPercent = (requiredMargin / input.balance) * 100;

  let tpPips: number | null = null;
  let rrRatio: number | null = null;
  let potentialProfit: number | null = null;

  if (
    input.slMode === 'price' &&
    input.takeProfitPrice &&
    Number.isFinite(input.takeProfitPrice) &&
    input.takeProfitPrice > 0
  ) {
    const validTpSide =
      direction === 'long'
        ? input.takeProfitPrice > input.entryPrice
        : input.takeProfitPrice < input.entryPrice;

    if (validTpSide) {
      tpPips = Math.abs(input.takeProfitPrice - input.entryPrice) / pipSize;
      rrRatio = tpPips / stopLossPips;
      potentialProfit = tpPips * pipValueForPosition - estimatedCommission;
    }
  }

  const targetRatios = [1, 2, 3, 5];
  const targets: ForexTargetRow[] = targetRatios.map((ratio) => {
    const targetPips = stopLossPips * ratio;
    let tpPrice: number | null = null;
    if (input.slMode === 'price' && direction !== 'neutral') {
      tpPrice =
        direction === 'long'
          ? input.entryPrice + targetPips * pipSize
          : input.entryPrice - targetPips * pipSize;
    }
    return {
      ratioLabel: `1:${ratio}`,
      ratio,
      tpPips: targetPips,
      tpPrice,
      profit: targetPips * pipValueForPosition - estimatedCommission,
    };
  });

  const warnings: ForexWarning[] = [];
  if (riskPercentEffective > 5) {
    warnings.push({
      code: 'high_risk',
      message: `Высокий риск на сделку (${riskPercentEffective.toFixed(1)}% от депозита). Рекомендуется 0.5–2%.`,
    });
  }
  if (requiredMargin > input.balance) {
    warnings.push({
      code: 'margin_exceeded',
      message: 'Требуемая маржа превышает баланс счёта. Уменьшите риск или увеличьте плечо.',
    });
  }
  if (standardLots < 0.01) {
    warnings.push({
      code: 'below_min_lot',
      message: 'Расчётный лот меньше 0.01 (минимальный микро-лот у большинства брокеров).',
    });
  }

  return {
    valid: true,
    instrumentSymbol: symbol,
    direction,
    riskAmount,
    riskPercentEffective,
    stopLossPips,
    pipValuePerStandardLot,
    pipValueForPosition,
    standardLots,
    miniLots,
    microLots,
    units,
    notionalAccount,
    requiredMargin,
    marginPercent,
    estimatedCommission,
    tpPips,
    rrRatio,
    potentialProfit,
    targets,
    warnings,
    effectiveQuoteToAccountRate,
  };
}
