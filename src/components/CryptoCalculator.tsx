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
  CRYPTO_PRESETS,
  calculateCryptoPosition,
  getCryptoPresetById,
  type CryptoMarketType,
  type CryptoRiskMode,
  type SlInputType,
  type TradeDirection,
} from '../calculators/crypto';
import { CRYPTO_EXCHANGES, getCryptoExchangeById } from '../config/platforms';
import { TRANSLATIONS, type AppLang } from '../i18n/translations';
import type { HistoryItem } from '../types/history';
import {
  formatCoins,
  formatMoney,
  formatNumber,
  formatPercent,
  formatPrice,
} from '../utils/format';

export type OrderEntryType = 'taker' | 'maker';

interface CryptoCalculatorProps {
  lang: AppLang;
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'createdAt'>) => void;
  selectedExchangeId?: string | null;
  onSelectExchange?: (
    exchangeId: string,
    marketType: CryptoMarketType,
    entryType: OrderEntryType,
  ) => void;
  marketType?: CryptoMarketType;
  onMarketTypeChange?: (marketType: CryptoMarketType) => void;
  entryType?: OrderEntryType;
  onEntryTypeChange?: (entryType: OrderEntryType) => void;
  entryFeePercent?: string;
  exitFeePercent?: string;
  onEntryFeeChange?: (value: string) => void;
  onExitFeeChange?: (value: string) => void;
  onInstrumentChange?: (pairId: string, customSymbol?: string) => void;
}

const RISK_CHIPS = [0.5, 1, 2, 3, 5];
const LEVERAGE_CHIPS = [1, 3, 5, 10, 20, 50, 100];

export function CryptoCalculator({
  lang,
  onSaveHistory,
  selectedExchangeId = 'binance',
  onSelectExchange,
  marketType: controlledMarketType,
  onMarketTypeChange,
  entryType: controlledEntryType,
  onEntryTypeChange,
  entryFeePercent: controlledEntryFee,
  exitFeePercent: controlledExitFee,
  onEntryFeeChange,
  onExitFeeChange,
  onInstrumentChange,
}: CryptoCalculatorProps) {
  const t = TRANSLATIONS[lang];
  const [localMarketType, setLocalMarketType] =
    useState<CryptoMarketType>('futures');
  const [localEntryType, setLocalEntryType] = useState<OrderEntryType>('taker');
  const [pairId, setPairId] = useState<string>('BTCUSDT');
  const [customSymbol, setCustomSymbol] = useState<string>('DOGE/USDT');
  const [deposit, setDeposit] = useState<string>('1000');
  const [riskMode, setRiskMode] = useState<CryptoRiskMode>('percent');
  const [riskPercent, setRiskPercent] = useState<string>('1');
  const [riskFixed, setRiskFixed] = useState<string>('10');
  const [direction, setDirection] = useState<TradeDirection>('long');
  const [entryPrice, setEntryPrice] = useState<string>('90000');
  const [slInputType, setSlInputType] = useState<SlInputType>('price');
  const [stopLossPrice, setStopLossPrice] = useState<string>('88200');
  const [stopLossPercent, setStopLossPercent] = useState<string>('2');
  const [takeProfitPrice, setTakeProfitPrice] = useState<string>('95400');
  const [leverage, setLeverage] = useState<string>('10');
  const [includeFees, setIncludeFees] = useState<boolean>(true);
  const [localEntryFee, setLocalEntryFee] = useState<string>('0.05');
  const [localExitFee, setLocalExitFee] = useState<string>('0.05');
  const [copied, setCopied] = useState<boolean>(false);

  const marketType = controlledMarketType ?? localMarketType;
  const entryType = controlledEntryType ?? localEntryType;
  const entryFeePercent = controlledEntryFee ?? localEntryFee;
  const exitFeePercent = controlledExitFee ?? localExitFee;

  const preset = getCryptoPresetById(pairId);
  const activeExchange = getCryptoExchangeById(selectedExchangeId);

  const handleMarketTypeSwitch = (nextMarket: CryptoMarketType) => {
    if (onMarketTypeChange) {
      onMarketTypeChange(nextMarket);
    } else {
      setLocalMarketType(nextMarket);
    }
    if (nextMarket === 'spot') {
      setDirection('long');
    }
  };

  const handleEntryTypeSwitch = (nextEntry: OrderEntryType) => {
    if (onEntryTypeChange) {
      onEntryTypeChange(nextEntry);
    } else {
      setLocalEntryType(nextEntry);
    }
  };

  const handleSelectPair = (newId: string) => {
    setPairId(newId);
    const p = getCryptoPresetById(newId);
    const entry = p.defaultPrice;
    const sl =
      direction === 'long'
        ? Number((entry * 0.98).toFixed(p.priceDecimals))
        : Number((entry * 1.02).toFixed(p.priceDecimals));
    const tp =
      direction === 'long'
        ? Number((entry * 1.06).toFixed(p.priceDecimals))
        : Number((entry * 0.94).toFixed(p.priceDecimals));
    setEntryPrice(String(entry));
    setStopLossPrice(String(sl));
    setTakeProfitPrice(String(tp));
    setStopLossPercent('2');
    onInstrumentChange?.(newId, customSymbol);
  };

  const handleDirectionChange = (nextDir: TradeDirection) => {
    setDirection(nextDir);
    const entryNum = Number(entryPrice);
    if (Number.isFinite(entryNum) && entryNum > 0) {
      const pct = Math.max(0.2, Math.min(50, Number(stopLossPercent) || 2)) / 100;
      const newSl =
        nextDir === 'long' ? entryNum * (1 - pct) : entryNum * (1 + pct);
      const newTp =
        nextDir === 'long' ? entryNum * (1 + pct * 3) : entryNum * (1 - pct * 3);
      setStopLossPrice(String(Number(newSl.toFixed(preset.priceDecimals))));
      if (takeProfitPrice.trim() !== '') {
        setTakeProfitPrice(String(Number(newTp.toFixed(preset.priceDecimals))));
      }
    }
  };

  const result = useMemo(
    () =>
      calculateCryptoPosition({
        marketType,
        pairId,
        customSymbol,
        deposit: Number(deposit),
        riskMode,
        riskPercent: Number(riskPercent),
        riskFixed: Number(riskFixed),
        direction,
        entryPrice: Number(entryPrice),
        slInputType,
        stopLossPrice: Number(stopLossPrice),
        stopLossPercent: Number(stopLossPercent),
        takeProfitPrice:
          takeProfitPrice.trim() === '' ? null : Number(takeProfitPrice),
        leverage: Number(leverage),
        includeFees,
        feePercent: Number(exitFeePercent),
        entryFeePercent: Number(entryFeePercent),
        exitFeePercent: Number(exitFeePercent),
      }),
    [
      marketType,
      pairId,
      customSymbol,
      deposit,
      riskMode,
      riskPercent,
      riskFixed,
      direction,
      entryPrice,
      slInputType,
      stopLossPrice,
      stopLossPercent,
      takeProfitPrice,
      leverage,
      includeFees,
      entryFeePercent,
      exitFeePercent,
    ],
  );

  const handleCopy = async () => {
    if (!result.valid) return;
    const lines = [
      `${t.marketCrypto} (${result.marketType === 'futures' ? t.futures : t.spot}) · ${result.symbol} · ${result.direction.toUpperCase()}`,
      `${t.positionSize}: ${formatCoins(result.positionSizeCoins, preset.qtyDecimals, lang)} ${result.coin} (${formatMoney(result.positionValueUsdt, 'USDT', lang)})`,
      `${t.requiredMargin}: ${formatMoney(result.requiredMargin, 'USDT', lang)} (${formatPercent(result.marginPercentOfDeposit, lang)})`,
      `${t.riskPrefix}: ${formatMoney(result.riskAmount, 'USDT', lang)} (${formatPercent(result.riskPercentEffective, lang)})`,
      `${t.entryPrice}: ${entryPrice} | SL: ${formatPrice(result.stopLossPrice, preset.priceDecimals, lang)} (${formatPercent(result.stopLossPercent, lang)})`,
      result.liquidationPrice !== null
        ? `${t.liquidationApprox}: ~${formatPrice(result.liquidationPrice, preset.priceDecimals, lang)}`
        : null,
    ].filter(Boolean);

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
    onSaveHistory({
      market: 'crypto',
      symbol: result.symbol,
      directionLabel:
        result.marketType === 'spot'
          ? `${t.spot} Buy`
          : `${result.direction.toUpperCase()} ${leverage}x`,
      primaryMetric: `${formatCoins(result.positionSizeCoins, preset.qtyDecimals, lang)} ${result.coin}`,
      secondaryMetric: formatMoney(result.positionValueUsdt, 'USDT', lang),
      riskText: `${formatMoney(result.riskAmount, 'USDT', lang)} (${formatPercent(result.riskPercentEffective, lang)})`,
      slText: `${formatPrice(result.stopLossPrice, preset.priceDecimals, lang)} (${formatPercent(result.stopLossPercent, lang)})`,
    });
  };

  return (
    <div className="calc-grid">
      {/* Левая колонка: параметры */}
      <section className="card" aria-label={t.cryptoParamsTitle}>
        <div className="card-header">
          <h2 className="card-title">{t.cryptoParamsTitle}</h2>
          <div className="segmented" style={{ width: 210 }}>
            <button
              type="button"
              className={`seg-btn ${marketType === 'futures' ? 'active' : ''}`}
              onClick={() => handleMarketTypeSwitch('futures')}
            >
              {t.futures}
            </button>
            <button
              type="button"
              className={`seg-btn ${marketType === 'spot' ? 'active' : ''}`}
              onClick={() => handleMarketTypeSwitch('spot')}
            >
              {t.spot}
            </button>
          </div>
        </div>

        <div className="form-stack">
          {/* Выбор пары */}
          <div className="field">
            <span className="field-label">{t.tradingPair}</span>
            <div className="chips-row" style={{ marginTop: 0 }}>
              {CRYPTO_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`chip ${pairId === item.id ? 'active' : ''}`}
                  onClick={() => handleSelectPair(item.id)}
                >
                  {item.id === 'CUSTOM' ? t.customPair : item.symbol}
                </button>
              ))}
            </div>
            {pairId === 'CUSTOM' && (
              <div className="input-wrap" style={{ marginTop: 6 }}>
                <input
                  type="text"
                  className="input-el"
                  value={customSymbol}
                  onChange={(e) => {
                    setCustomSymbol(e.target.value);
                    onInstrumentChange?.('CUSTOM', e.target.value);
                  }}
                  placeholder={t.customPairPlaceholder}
                />
              </div>
            )}
          </div>

          {/* Депозит и риск */}
          <div className="field-row-2">
            <div className="field">
              <label className="field-label" htmlFor="crypto-deposit">
                {t.deposit}
              </label>
              <div className="input-wrap">
                <input
                  id="crypto-deposit"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  className="input-el num"
                  value={deposit}
                  onChange={(e) => setDeposit(e.target.value)}
                />
                <span className="input-suffix">USDT</span>
              </div>
            </div>

            <div className="field">
              <div className="field-head">
                <label className="field-label" htmlFor="crypto-risk">
                  {t.riskPerTrade}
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
                    USDT
                  </button>
                </div>
              </div>
              <div className="input-wrap">
                <input
                  id="crypto-risk"
                  type="number"
                  inputMode="decimal"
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
                  {riskMode === 'percent' ? '%' : 'USDT'}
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

          {/* Направление и плечо */}
          <div className="field-row-2">
            <div className="field">
              <span className="field-label">{t.direction}</span>
              <div className="segmented">
                <button
                  type="button"
                  className={`seg-btn ${direction === 'long' ? 'active-long' : ''}`}
                  onClick={() => handleDirectionChange('long')}
                >
                  {t.longBuy}
                </button>
                <button
                  type="button"
                  disabled={marketType === 'spot'}
                  className={`seg-btn ${
                    marketType === 'futures' && direction === 'short'
                      ? 'active-short'
                      : ''
                  }`}
                  onClick={() => handleDirectionChange('short')}
                >
                  {t.shortSell}
                </button>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="crypto-leverage">
                {t.leverage} {marketType === 'spot' ? t.spot1x : ''}
              </label>
              <div className="input-wrap">
                <input
                  id="crypto-leverage"
                  type="number"
                  inputMode="decimal"
                  min="1"
                  max="200"
                  step="1"
                  disabled={marketType === 'spot'}
                  className="input-el num"
                  value={marketType === 'spot' ? '1' : leverage}
                  onChange={(e) => setLeverage(e.target.value)}
                />
                <span className="input-suffix">x</span>
              </div>
            </div>
          </div>

          {marketType === 'futures' && (
            <div className="chips-row" style={{ marginTop: -6 }}>
              {LEVERAGE_CHIPS.map((lev) => (
                <button
                  key={lev}
                  type="button"
                  className={`chip ${Number(leverage) === lev ? 'active' : ''}`}
                  onClick={() => setLeverage(String(lev))}
                >
                  {lev}x
                </button>
              ))}
            </div>
          )}

          {/* Цены */}
          <div className="field-row-3">
            <div className="field">
              <label className="field-label" htmlFor="crypto-entry">
                {t.entryPrice}
              </label>
              <div className="input-wrap">
                <input
                  id="crypto-entry"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  className="input-el num"
                  value={entryPrice}
                  onChange={(e) => setEntryPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <div className="field-head">
                <label className="field-label" htmlFor="crypto-sl">
                  {t.stopLoss}
                </label>
                <div className="segmented" style={{ width: 96 }}>
                  <button
                    type="button"
                    className={`seg-btn ${slInputType === 'price' ? 'active' : ''}`}
                    style={{ padding: '2px 5px', fontSize: '0.72rem' }}
                    onClick={() => setSlInputType('price')}
                  >
                    {t.priceUnit}
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${slInputType === 'percent' ? 'active' : ''}`}
                    style={{ padding: '2px 5px', fontSize: '0.72rem' }}
                    onClick={() => setSlInputType('percent')}
                  >
                    %
                  </button>
                </div>
              </div>
              <div className="input-wrap">
                <input
                  id="crypto-sl"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  className="input-el num"
                  value={
                    slInputType === 'price' ? stopLossPrice : stopLossPercent
                  }
                  onChange={(e) =>
                    slInputType === 'price'
                      ? setStopLossPrice(e.target.value)
                      : setStopLossPercent(e.target.value)
                  }
                />
                {slInputType === 'percent' && (
                  <span className="input-suffix">%</span>
                )}
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="crypto-tp">
                {t.takeProfit} <span className="field-hint">{t.optional}</span>
              </label>
              <div className="input-wrap">
                <input
                  id="crypto-tp"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  className="input-el num"
                  placeholder={t.optionalPlaceholder}
                  value={takeProfitPrice}
                  onChange={(e) => setTakeProfitPrice(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Комиссия биржи */}
          <div className="fee-block">
            <div className="checkbox-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={includeFees}
                  onChange={(e) => setIncludeFees(e.target.checked)}
                />
                {t.includeExchangeFee}
              </label>

              {includeFees && (
                <div className="segmented" style={{ width: 170 }}>
                  <button
                    type="button"
                    className={`seg-btn ${entryType === 'taker' ? 'active' : ''}`}
                    style={{ padding: '4px 6px', fontSize: '0.74rem' }}
                    onClick={() => handleEntryTypeSwitch('taker')}
                  >
                    Taker
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${entryType === 'maker' ? 'active' : ''}`}
                    style={{ padding: '4px 6px', fontSize: '0.74rem' }}
                    onClick={() => handleEntryTypeSwitch('maker')}
                  >
                    Maker
                  </button>
                </div>
              )}
            </div>

            {includeFees && (
              <>
                <div className="field-row-2" style={{ marginTop: 10 }}>
                  <div className="field">
                    <label className="field-label" htmlFor="crypto-fee-in">
                      {t.entryOrderLabel} ({entryType === 'maker' ? t.limitLabel : t.marketLabel})
                    </label>
                    <div className="input-wrap">
                      <input
                        id="crypto-fee-in"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="0.005"
                        className="input-el num"
                        value={entryFeePercent}
                        onChange={(e) =>
                          onEntryFeeChange
                            ? onEntryFeeChange(e.target.value)
                            : setLocalEntryFee(e.target.value)
                        }
                      />
                      <span className="input-suffix">%</span>
                    </div>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="crypto-fee-out">
                      {t.exitSlLabel}
                    </label>
                    <div className="input-wrap">
                      <input
                        id="crypto-fee-out"
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="0.005"
                        className="input-el num"
                        value={exitFeePercent}
                        onChange={(e) =>
                          onExitFeeChange
                            ? onExitFeeChange(e.target.value)
                            : setLocalExitFee(e.target.value)
                        }
                      />
                      <span className="input-suffix">%</span>
                    </div>
                  </div>
                </div>

                <div className="chips-row">
                  {CRYPTO_EXCHANGES.map((ex) => {
                    const isActive = selectedExchangeId === ex.id;
                    const taker =
                      marketType === 'spot'
                        ? ex.spotTakerFee
                        : ex.futuresTakerFee;
                    const maker =
                      marketType === 'spot'
                        ? ex.spotMakerFee
                        : ex.futuresMakerFee;
                    return (
                      <button
                        key={ex.id}
                        type="button"
                        className={`chip ${isActive ? 'active' : ''}`}
                        onClick={() => {
                          if (onSelectExchange) {
                            onSelectExchange(ex.id, marketType, entryType);
                          } else {
                            setLocalEntryFee(
                              String(entryType === 'maker' ? maker : taker),
                            );
                            setLocalExitFee(String(taker));
                          }
                        }}
                      >
                        {ex.name} {entryType === 'maker' ? `${maker}%/${taker}%` : `${taker}%`}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Правая колонка: результаты */}
      <section className="card result-sticky" aria-label={t.positionSize}>
        {!result.valid ? (
          <div className="alert alert-error">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{result.error}</span>
          </div>
        ) : (
          <>
            <div className="hero-metric">
              <div className="hero-top">
                <span className="hero-label">
                  {t.positionSize} {activeExchange ? `· ${activeExchange.name}` : ''}
                </span>
                <span
                  className={`badge ${
                    result.direction === 'long' ? 'badge-long' : 'badge-short'
                  }`}
                >
                  {result.direction === 'long' ? (
                    <TrendingUp size={12} />
                  ) : (
                    <TrendingDown size={12} />
                  )}
                  {result.marketType === 'spot'
                    ? t.spot.toUpperCase()
                    : `${result.direction.toUpperCase()} ${leverage}x`}
                </span>
              </div>
              <div className="hero-value num">
                {formatCoins(result.positionSizeCoins, preset.qtyDecimals, lang)}{' '}
                {result.coin}
              </div>
              <div className="hero-sub num">
                {t.dealVolume}:{' '}
                <strong>{formatMoney(result.positionValueUsdt, 'USDT', lang)}</strong>
              </div>
            </div>

            {result.warnings.map((w) => (
              <div key={w.code} className="alert alert-warning">
                <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{t.cryptoWarnings[w.code] ?? w.message}</span>
              </div>
            ))}

            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-label">{t.requiredMargin}</div>
                <div className="stat-value num">
                  {formatMoney(result.requiredMargin, 'USDT', lang)}
                </div>
                <div className="stat-sub num">
                  {formatPercent(result.marginPercentOfDeposit, lang)} {t.ofDeposit}
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-label">{t.riskAmountWithFee}</div>
                <div className="stat-value num text-short">
                  -{formatMoney(result.riskAmount, 'USDT', lang)}
                </div>
                <div className="stat-sub num">
                  {formatPercent(result.riskPercentEffective, lang)} · {t.feeLabel}{' '}
                  {formatMoney(result.estimatedSlFees, 'USDT', lang)}
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-label">{t.stopLoss}</div>
                <div className="stat-value num">
                  {formatPrice(result.stopLossPrice, preset.priceDecimals, lang)}
                </div>
                <div className="stat-sub num">
                  {t.distanceLabel}: {formatPercent(result.stopLossPercent, lang)}
                </div>
              </div>

              <div className="stat-box">
                <div className="stat-label">
                  {result.liquidationPrice !== null
                    ? t.liquidationApprox
                    : t.maxLevForStop}
                </div>
                <div className="stat-value num text-warning">
                  {result.liquidationPrice !== null
                    ? formatPrice(result.liquidationPrice, preset.priceDecimals, lang)
                    : `1x (${t.spot})`}
                </div>
                <div className="stat-sub num">
                  {t.recLeveragePrefix} {result.recommendedMaxLeverage}x
                </div>
              </div>
            </div>

            {/* R:R и цели */}
            <div className="rr-card">
              <div className="field-head">
                <span className="field-label">{t.rrAndTargets}</span>
                {result.rrRatio !== null && result.netProfit !== null && (
                  <span
                    className="num text-long"
                    style={{ fontWeight: 700, fontSize: '0.84rem' }}
                  >
                    1 : {formatNumber(result.rrRatio, 2, 2, lang)} (+
                    {formatMoney(result.netProfit, 'USDT', lang)})
                  </span>
                )}
              </div>

              {result.rrRatio !== null && (
                <>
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
                  {result.roePercent !== null && (
                    <div className="field-hint num" style={{ marginBottom: 6 }}>
                      {t.roeOnMargin}: +{formatPercent(result.roePercent, lang)} (
                      {t.netWithFeesNote})
                    </div>
                  )}
                </>
              )}

              <table className="targets-table">
                <thead>
                  <tr>
                    <th>R:R</th>
                    <th>{t.tpPriceCol}</th>
                    <th>{t.moveCol}</th>
                    <th>{t.netProfitCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {result.targets.map((row) => (
                    <tr key={row.ratioLabel}>
                      <td className="num">
                        <strong>{row.ratioLabel}</strong>
                      </td>
                      <td className="num">
                        {formatPrice(row.tpPrice, preset.priceDecimals, lang)}
                      </td>
                      <td className="num">+{formatPercent(row.tpPercent, lang)}</td>
                      <td className="num text-long">
                        +{formatMoney(row.netProfit, 'USDT', lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="actions-row">
              <button type="button" className="btn" onClick={handleCopy}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? t.copied : t.copyResult}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSave}
              >
                <BookmarkPlus size={15} />
                {t.saveToHistory}
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
