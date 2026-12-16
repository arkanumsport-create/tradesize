import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  Check,
  Copy,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  FOREX_CATEGORY_LABELS,
  FOREX_INSTRUMENTS,
  calculateForexLot,
  getDefaultQuoteToAccountRate,
  getInstrumentById,
  type AccountCurrency,
  type ForexCategory,
  type RiskMode,
  type StopLossInputMode,
} from '../calculators/forex';
import { FOREX_BROKERS } from '../config/platforms';
import type { HistoryItem } from '../types/history';
import {
  formatLots,
  formatMoney,
  formatNumber,
  formatPercent,
  formatPrice,
} from '../utils/format';

interface ForexCalculatorProps {
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'createdAt'>) => void;
  onInstrumentChange?: (instrumentId: string, customSymbol?: string) => void;
  selectedBrokerId?: string | null;
  commissionPerLot?: string;
  onCommissionChange?: (value: string) => void;
  onSelectBroker?: (brokerId: string, commissionPerLot: number) => void;
}

const ACCOUNT_CURRENCIES: AccountCurrency[] = ['USD', 'EUR', 'GBP', 'RUB'];
const RISK_CHIPS = [0.5, 1, 2, 3, 5];
const FOREX_LEVERAGES = [30, 50, 100, 200, 500];
const CATEGORIES: ForexCategory[] = [
  'majors',
  'jpy',
  'crosses',
  'metals',
  'indices',
  'custom',
];

export function ForexCalculator({
  onSaveHistory,
  onInstrumentChange,
  selectedBrokerId = null,
  commissionPerLot: controlledCommission,
  onCommissionChange,
  onSelectBroker,
}: ForexCalculatorProps) {
  const [accountCurrency, setAccountCurrency] = useState<AccountCurrency>('USD');
  const [balance, setBalance] = useState<string>('10000');
  const [riskMode, setRiskMode] = useState<RiskMode>('percent');
  const [riskPercent, setRiskPercent] = useState<string>('1');
  const [riskFixed, setRiskFixed] = useState<string>('100');
  const [instrumentId, setInstrumentId] = useState<string>('EURUSD');
  const [slMode, setSlMode] = useState<StopLossInputMode>('pips');
  const [stopLossPips, setStopLossPips] = useState<string>('25');
  const [entryPrice, setEntryPrice] = useState<string>('1.085');
  const [stopLossPrice, setStopLossPrice] = useState<string>('1.0825');
  const [takeProfitPrice, setTakeProfitPrice] = useState<string>('1.0925');
  const [leverage, setLeverage] = useState<number>(100);
  const [currentPrice, setCurrentPrice] = useState<string>('1.085');
  const [quoteToAccountRate, setQuoteToAccountRate] = useState<string>('1');
  const [customSymbol, setCustomSymbol] = useState<string>('CUSTOM/USD');
  const [customContractSize, setCustomContractSize] = useState<string>('100000');
  const [customPipSize, setCustomPipSize] = useState<string>('0.0001');
  const [localCommissionPerLot, setLocalCommissionPerLot] =
    useState<string>('0');
  const [copied, setCopied] = useState<boolean>(false);

  const commissionPerLot = controlledCommission ?? localCommissionPerLot;
  const setCommissionPerLot = (val: string) => {
    if (onCommissionChange) {
      onCommissionChange(val);
    } else {
      setLocalCommissionPerLot(val);
    }
  };

  const instrument = getInstrumentById(instrumentId);

  const needsConversionInput =
    instrument.id === 'CUSTOM' ||
    (instrument.quote !== accountCurrency &&
      instrument.base !== accountCurrency);

  const handleInstrumentChange = (nextId: string) => {
    setInstrumentId(nextId);
    const nextInst = getInstrumentById(nextId);
    const entry = nextInst.defaultPrice;
    const slOffset = nextInst.pipSize * 25;
    const tpOffset = nextInst.pipSize * 75;
    setCurrentPrice(String(entry));
    setEntryPrice(String(entry));
    setStopLossPrice(
      String(Number((entry - slOffset).toFixed(nextInst.priceDecimals))),
    );
    setTakeProfitPrice(
      String(Number((entry + tpOffset).toFixed(nextInst.priceDecimals))),
    );
    setStopLossPips('25');
    setQuoteToAccountRate(
      String(
        Number(
          getDefaultQuoteToAccountRate(nextInst, accountCurrency, entry).toFixed(
            5,
          ),
        ),
      ),
    );
    onInstrumentChange?.(nextId, customSymbol);
  };

  const handleAccountCurrencyChange = (nextCurrency: AccountCurrency) => {
    setAccountCurrency(nextCurrency);
    setQuoteToAccountRate(
      String(
        Number(
          getDefaultQuoteToAccountRate(
            instrument,
            nextCurrency,
            Number(currentPrice),
          ).toFixed(5),
        ),
      ),
    );
  };

  const result = useMemo(
    () =>
      calculateForexLot({
        accountCurrency,
        balance: Number(balance),
        riskMode,
        riskPercent: Number(riskPercent),
        riskFixed: Number(riskFixed),
        instrumentId,
        slMode,
        stopLossPips: Number(stopLossPips),
        entryPrice: Number(entryPrice),
        stopLossPrice: Number(stopLossPrice),
        takeProfitPrice:
          takeProfitPrice.trim() === '' ? null : Number(takeProfitPrice),
        leverage,
        commissionPerLot: Number(commissionPerLot),
        currentPrice: Number(currentPrice),
        quoteToAccountRate: Number(quoteToAccountRate),
        customSymbol,
        customContractSize: Number(customContractSize),
        customPipSize: Number(customPipSize),
      }),
    [
      accountCurrency,
      balance,
      riskMode,
      riskPercent,
      riskFixed,
      instrumentId,
      slMode,
      stopLossPips,
      entryPrice,
      stopLossPrice,
      takeProfitPrice,
      leverage,
      commissionPerLot,
      currentPrice,
      quoteToAccountRate,
      customSymbol,
      customContractSize,
      customPipSize,
    ],
  );

  const handleCopy = async () => {
    if (!result.valid) return;
    const lines = [
      `Форекс · ${result.instrumentSymbol} (${accountCurrency})`,
      `Лот: ${formatLots(result.standardLots)} (${formatNumber(result.units, 0, 0)} ед.)`,
      `Стоимость 1 п.: ${formatMoney(result.pipValueForPosition, accountCurrency)} (${formatMoney(result.pipValuePerStandardLot, accountCurrency)} / лот)`,
      `Риск: ${formatMoney(result.riskAmount, accountCurrency)} (${formatPercent(result.riskPercentEffective)})`,
      `Stop Loss: ${formatNumber(result.stopLossPips, 0, 1)} пунктов`,
      `Маржа (1:${leverage}): ${formatMoney(result.requiredMargin, accountCurrency)} (${formatPercent(result.marginPercent)})`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Игнорируем отказ буфера обмена
    }
  };

  const handleSave = () => {
    if (!result.valid) return;
    const dirLabel =
      result.direction === 'long'
        ? 'BUY'
        : result.direction === 'short'
          ? 'SELL'
          : `1:${leverage}`;
    onSaveHistory({
      market: 'forex',
      symbol: result.instrumentSymbol,
      directionLabel: dirLabel,
      primaryMetric: `${formatLots(result.standardLots)} лота`,
      secondaryMetric: `${formatMoney(result.pipValueForPosition, accountCurrency)}/п.`,
      riskText: `${formatMoney(result.riskAmount, accountCurrency)} (${formatPercent(result.riskPercentEffective)})`,
      slText: `${formatNumber(result.stopLossPips, 0, 1)} п.`,
    });
  };

  return (
    <div className="calc-grid">
      {/* Левая колонка: параметры */}
      <section className="card" aria-label="Параметры сделки Форекс">
        <div className="card-header">
          <h2 className="card-title">Параметры сделки (Форекс)</h2>
          <div className="segmented" style={{ width: 220 }}>
            {ACCOUNT_CURRENCIES.map((cur) => (
              <button
                key={cur}
                type="button"
                className={`seg-btn ${accountCurrency === cur ? 'active' : ''}`}
                onClick={() => handleAccountCurrencyChange(cur)}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        <div className="form-stack">
          {/* Баланс и риск */}
          <div className="field-row-2">
            <div className="field">
              <label className="field-label" htmlFor="fx-balance">
                Баланс счёта
              </label>
              <div className="input-wrap">
                <input
                  id="fx-balance"
                  type="number"
                  min="0"
                  step="any"
                  className="input-el num"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                />
                <span className="input-suffix">{accountCurrency}</span>
              </div>
            </div>

            <div className="field">
              <div className="field-head">
                <label className="field-label" htmlFor="fx-risk">
                  Риск на сделку
                </label>
                <div className="segmented" style={{ width: 112 }}>
                  <button
                    type="button"
                    className={`seg-btn ${riskMode === 'percent' ? 'active' : ''}`}
                    style={{ padding: '3px 6px', fontSize: '0.74rem' }}
                    onClick={() => setRiskMode('percent')}
                  >
                    %
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${riskMode === 'fixed' ? 'active' : ''}`}
                    style={{ padding: '3px 6px', fontSize: '0.74rem' }}
                    onClick={() => setRiskMode('fixed')}
                  >
                    {accountCurrency}
                  </button>
                </div>
              </div>
              <div className="input-wrap">
                <input
                  id="fx-risk"
                  type="number"
                  min="0"
                  step="any"
                  className="input-el num"
                  value={riskMode === 'percent' ? riskPercent : riskFixed}
                  onChange={(e) =>
                    riskMode === 'percent'
                      ? setRiskPercent(e.target.value)
                      : setRiskFixed(e.target.value)
                  }
                />
                <span className="input-suffix">
                  {riskMode === 'percent' ? '%' : accountCurrency}
                </span>
              </div>
            </div>
          </div>

          {riskMode === 'percent' && (
            <div className="chips-row" style={{ marginTop: -6 }}>
              {RISK_CHIPS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  className={`chip ${Number(riskPercent) === pct ? 'active' : ''}`}
                  onClick={() => setRiskPercent(String(pct))}
                >
                  {pct}%
                </button>
              ))}
            </div>
          )}

          {/* Инструмент и плечо */}
          <div className="field-row-2">
            <div className="field">
              <label className="field-label" htmlFor="fx-instrument">
                Инструмент
              </label>
              <div className="input-wrap">
                <select
                  id="fx-instrument"
                  className="select-el"
                  value={instrumentId}
                  onChange={(e) => handleInstrumentChange(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <optgroup key={cat} label={FOREX_CATEGORY_LABELS[cat]}>
                      {FOREX_INSTRUMENTS.filter((i) => i.category === cat).map(
                        (item) => (
                          <option key={item.id} value={item.id}>
                            {item.label}
                          </option>
                        ),
                      )}
                    </optgroup>
                  ))}
                </select>
              </div>
              {instrument.note && (
                <span className="field-hint">{instrument.note}</span>
              )}
            </div>

            <div className="field">
              <label className="field-label" htmlFor="fx-leverage">
                Плечо счёта
              </label>
              <div className="input-wrap">
                <select
                  id="fx-leverage"
                  className="select-el num"
                  value={leverage}
                  onChange={(e) => setLeverage(Number(e.target.value))}
                >
                  {FOREX_LEVERAGES.map((lev) => (
                    <option key={lev} value={lev}>
                      1 : {lev}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Настройки для CUSTOM */}
          {instrumentId === 'CUSTOM' && (
            <div className="field-row-3">
              <div className="field">
                <label className="field-label" htmlFor="fx-custom-sym">
                  Тикер
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-custom-sym"
                    type="text"
                    className="input-el"
                    value={customSymbol}
                    onChange={(e) => {
                      setCustomSymbol(e.target.value);
                      onInstrumentChange?.('CUSTOM', e.target.value);
                    }}
                  />
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="fx-custom-contract">
                  Контракт (1 лот)
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-custom-contract"
                    type="number"
                    min="0"
                    step="any"
                    className="input-el num"
                    value={customContractSize}
                    onChange={(e) => setCustomContractSize(e.target.value)}
                  />
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="fx-custom-pip">
                  Размер 1 пункта
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-custom-pip"
                    type="number"
                    min="0"
                    step="any"
                    className="input-el num"
                    value={customPipSize}
                    onChange={(e) => setCustomPipSize(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Режим Stop Loss */}
          <div className="field">
            <div className="field-head">
              <span className="field-label">Способ задания Stop Loss</span>
              <div className="segmented" style={{ width: 230 }}>
                <button
                  type="button"
                  className={`seg-btn ${slMode === 'pips' ? 'active' : ''}`}
                  onClick={() => setSlMode('pips')}
                >
                  В пунктах
                </button>
                <button
                  type="button"
                  className={`seg-btn ${slMode === 'price' ? 'active' : ''}`}
                  onClick={() => setSlMode('price')}
                >
                  По ценам
                </button>
              </div>
            </div>
          </div>

          {slMode === 'pips' ? (
            <div className="field-row-2">
              <div className="field">
                <label className="field-label" htmlFor="fx-sl-pips">
                  Stop Loss (пункты)
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-sl-pips"
                    type="number"
                    min="0"
                    step="any"
                    className="input-el num"
                    value={stopLossPips}
                    onChange={(e) => setStopLossPips(e.target.value)}
                  />
                  <span className="input-suffix">п.</span>
                </div>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="fx-cur-price">
                  Текущий курс {instrument.symbol}
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-cur-price"
                    type="number"
                    min="0"
                    step="any"
                    className="input-el num"
                    value={currentPrice}
                    onChange={(e) => setCurrentPrice(e.target.value)}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="field-row-3">
              <div className="field">
                <label className="field-label" htmlFor="fx-entry">
                  Цена входа
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-entry"
                    type="number"
                    min="0"
                    step="any"
                    className="input-el num"
                    value={entryPrice}
                    onChange={(e) => setEntryPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="fx-sl-price">
                  Stop Loss
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-sl-price"
                    type="number"
                    min="0"
                    step="any"
                    className="input-el num"
                    value={stopLossPrice}
                    onChange={(e) => setStopLossPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="fx-tp-price">
                  Take Profit <span className="field-hint">(опц.)</span>
                </label>
                <div className="input-wrap">
                  <input
                    id="fx-tp-price"
                    type="number"
                    min="0"
                    step="any"
                    className="input-el num"
                    placeholder="Необязательно"
                    value={takeProfitPrice}
                    onChange={(e) => setTakeProfitPrice(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Курс конвертации для кроссов / другой валюты счёта */}
          {needsConversionInput && (
            <div className="field">
              <label className="field-label" htmlFor="fx-conv-rate">
                Курс конвертации ({instrument.quote}/{accountCurrency})
              </label>
              <div className="input-wrap">
                <input
                  id="fx-conv-rate"
                  type="number"
                  min="0"
                  step="any"
                  className="input-el num"
                  value={quoteToAccountRate}
                  onChange={(e) => setQuoteToAccountRate(e.target.value)}
                />
                <span className="input-suffix">{accountCurrency}</span>
              </div>
              <span className="field-hint">
                Сколько {accountCurrency} стоит 1 {instrument.quote} (можно уточнить по текущему рынку)
              </span>
            </div>
          )}

          {/* Комиссия брокера ECN за 1 стандартный лот */}
          <div className="field">
            <label className="field-label" htmlFor="fx-commission">
              Комиссия брокера за 1.00 лот (круг ECN / Raw)
            </label>
            <div className="input-wrap">
              <input
                id="fx-commission"
                type="number"
                min="0"
                step="0.5"
                className="input-el num"
                value={commissionPerLot}
                onChange={(e) => setCommissionPerLot(e.target.value)}
              />
              <span className="input-suffix">{accountCurrency}/лот</span>
            </div>
            <div className="chips-row">
              <button
                type="button"
                className={`chip ${Number(commissionPerLot) === 0 && !selectedBrokerId ? 'active' : ''}`}
                onClick={() => {
                  if (onSelectBroker) {
                    onSelectBroker('', 0);
                  } else {
                    setCommissionPerLot('0');
                  }
                }}
              >
                Standard $0
              </button>
              {FOREX_BROKERS.map((broker) => (
                <button
                  key={broker.id}
                  type="button"
                  className={`chip ${selectedBrokerId === broker.id ? 'active' : ''}`}
                  onClick={() => {
                    if (onSelectBroker) {
                      onSelectBroker(broker.id, broker.ecnCommissionPerLot);
                    } else {
                      setCommissionPerLot(String(broker.ecnCommissionPerLot));
                    }
                  }}
                >
                  {broker.name} ${broker.ecnCommissionPerLot}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Правая колонка: результаты */}
      <section className="card result-sticky" aria-label="Результаты расчёта Форекс">
        {!result.valid ? (
          <div className="alert alert-error">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{result.error}</span>
          </div>
        ) : (
          <>
            <div className="hero-metric">
              <div className="hero-top">
                <span className="hero-label">Рекомендуемый размер лота</span>
                <span
                  className={`badge ${
                    result.direction === 'long'
                      ? 'badge-long'
                      : result.direction === 'short'
                        ? 'badge-short'
                        : 'badge-neutral'
                  }`}
                >
                  {result.direction === 'long' && <TrendingUp size={12} />}
                  {result.direction === 'short' && <TrendingDown size={12} />}
                  {result.direction === 'long'
                    ? 'BUY'
                    : result.direction === 'short'
                      ? 'SELL'
                      : result.instrumentSymbol}
                </span>
              </div>
              <div className="hero-value num">
                {formatLots(result.standardLots)} лота
              </div>
              <div className="hero-sub num">
                Мини: <strong>{formatNumber(result.miniLots, 2, 2)}</strong> ·
                Микро: <strong>{formatNumber(result.microLots, 1, 1)}</strong> ·
                Units: <strong>{formatNumber(result.units, 0, 0)}</strong>
              </div>
            </div>

            {result.warnings.map((w) => (
              <div key={w.code} className="alert alert-warning">
                <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{w.message}</span>
              </div>
            ))}

            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-label">Стоимость 1 пункта</div>
                <div className="stat-value num">
                  {formatMoney(result.pipValueForPosition, accountCurrency)}
                </div>
                <div className="stat-sub num">
                  1.00 лот = {formatMoney(result.pipValuePerStandardLot, accountCurrency)}
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-label">Риск на сделку</div>
                <div className="stat-value num text-short">
                  -{formatMoney(result.riskAmount, accountCurrency)}
                </div>
                <div className="stat-sub num">
                  {formatPercent(result.riskPercentEffective)} от баланса
                  {result.estimatedCommission > 0
                    ? ` · комиссия ${formatMoney(result.estimatedCommission, accountCurrency)}`
                    : ''}
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-label">Stop Loss</div>
                <div className="stat-value num">
                  {formatNumber(result.stopLossPips, 0, 1)} п.
                </div>
                <div className="stat-sub num">
                  Контракт: {formatNumber(instrument.contractSize, 0, 0)}
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-label">Требуемая маржа</div>
                <div className="stat-value num">
                  {formatMoney(result.requiredMargin, accountCurrency)}
                </div>
                <div className="stat-sub num">
                  {formatPercent(result.marginPercent)} (плечо 1:{leverage})
                </div>
              </div>
            </div>

            {/* R:R и цели */}
            <div className="rr-card">
              <div className="field-head">
                <span className="field-label">Risk / Reward и ориентиры TP</span>
                {result.rrRatio !== null && result.potentialProfit !== null && (
                  <span
                    className="num text-long"
                    style={{ fontWeight: 700, fontSize: '0.84rem' }}
                  >
                    1 : {formatNumber(result.rrRatio, 2, 2)} (+
                    {formatMoney(result.potentialProfit, accountCurrency)})
                  </span>
                )}
              </div>

              {result.rrRatio !== null && (
                <div className="rr-bar">
                  <div
                    className="rr-bar-risk"
                    style={{
                      width: `${(1 / (1 + result.rrRatio)) * 100}%`,
                    }}
                  />
                  <div
                    className="rr-bar-reward"
                    style={{
                      width: `${(result.rrRatio / (1 + result.rrRatio)) * 100}%`,
                    }}
                  />
                </div>
              )}

              <table className="targets-table">
                <thead>
                  <tr>
                    <th>R:R</th>
                    <th>Пункты</th>
                    {slMode === 'price' && <th>Цена TP</th>}
                    <th>Прибыль</th>
                  </tr>
                </thead>
                <tbody>
                  {result.targets.map((row) => (
                    <tr key={row.ratioLabel}>
                      <td className="num">
                        <strong>{row.ratioLabel}</strong>
                      </td>
                      <td className="num">
                        +{formatNumber(row.tpPips, 0, 1)} п.
                      </td>
                      {slMode === 'price' && (
                        <td className="num">
                          {row.tpPrice !== null
                            ? formatPrice(row.tpPrice, instrument.priceDecimals)
                            : '—'}
                        </td>
                      )}
                      <td className="num text-long">
                        +{formatMoney(row.profit, accountCurrency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="actions-row">
              <button type="button" className="btn" onClick={handleCopy}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Скопировано' : 'Копировать расчёт'}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSave}
              >
                <BookmarkPlus size={15} />
                Сохранить в историю
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
