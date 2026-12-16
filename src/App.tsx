import { useEffect, useMemo, useState } from 'react';
import {
  Bitcoin,
  CandlestickChart,
  Moon,
  Sun,
} from 'lucide-react';
import {
  getCryptoPresetById,
  type CryptoMarketType,
} from './calculators/crypto';
import { getInstrumentById } from './calculators/forex';
import {
  CryptoCalculator,
  type OrderEntryType,
} from './components/CryptoCalculator';
import { ForexCalculator } from './components/ForexCalculator';
import { HistoryPanel } from './components/HistoryPanel';
import { PartnerPlatforms } from './components/PartnerPlatforms';
import { TradingViewChart } from './components/TradingViewChart';
import { getCryptoExchangeById } from './config/platforms';
import {
  loadHistory,
  prependHistoryItem,
  saveHistory,
  type HistoryItem,
  type MarketTab,
} from './types/history';
import {
  getCryptoTradingViewSymbol,
  getForexTradingViewSymbol,
} from './utils/tradingViewSymbol';

type AppTheme = 'dark' | 'light';

const TAB_STORAGE_KEY = 'lot_calculator_tab_v1';
const THEME_STORAGE_KEY = 'lot_calculator_theme_v3';

export function App() {
  const [activeTab, setActiveTab] = useState<MarketTab>(() => {
    try {
      const saved = localStorage.getItem(TAB_STORAGE_KEY);
      return saved === 'forex' ? 'forex' : 'crypto';
    } catch {
      return 'crypto';
    }
  });

  const [theme, setTheme] = useState<AppTheme>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedExchangeId, setSelectedExchangeId] = useState<string | null>(
    'binance',
  );
  const [cryptoMarketType, setCryptoMarketType] =
    useState<CryptoMarketType>('futures');
  const [cryptoEntryType, setCryptoEntryType] =
    useState<OrderEntryType>('taker');
  const [cryptoEntryFee, setCryptoEntryFee] = useState<string>('0.05');
  const [cryptoExitFee, setCryptoExitFee] = useState<string>('0.05');
  const [cryptoPairId, setCryptoPairId] = useState<string>('BTCUSDT');
  const [cryptoCustomSymbol, setCryptoCustomSymbol] =
    useState<string>('DOGE/USDT');

  const [selectedBrokerId, setSelectedBrokerId] = useState<string | null>(null);
  const [forexCommissionPerLot, setForexCommissionPerLot] =
    useState<string>('0');
  const [forexInstrumentId, setForexInstrumentId] =
    useState<string>('EURUSD');
  const [forexCustomSymbol, setForexCustomSymbol] =
    useState<string>('CUSTOM/USD');
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const applyExchangeRates = (
    exchangeId: string,
    market: CryptoMarketType,
    entry: OrderEntryType,
  ) => {
    const ex = getCryptoExchangeById(exchangeId);
    if (!ex) return;
    const taker = market === 'spot' ? ex.spotTakerFee : ex.futuresTakerFee;
    const maker = market === 'spot' ? ex.spotMakerFee : ex.futuresMakerFee;
    setSelectedExchangeId(exchangeId);
    setCryptoEntryFee(String(entry === 'maker' ? maker : taker));
    setCryptoExitFee(String(taker));
  };

  const handleTabChange = (tab: MarketTab) => {
    setActiveTab(tab);
    try {
      localStorage.setItem(TAB_STORAGE_KEY, tab);
    } catch {
      // ignore
    }
  };

  const handleSelectBroker = (brokerId: string, commission: number) => {
    setSelectedBrokerId(brokerId || null);
    setForexCommissionPerLot(String(commission));
  };

  const handleSaveHistory = (item: Omit<HistoryItem, 'id' | 'createdAt'>) => {
    setHistory((prev) => prependHistoryItem(prev, item));
  };

  const handleDeleteHistory = (id: string) => {
    setHistory((prev) => {
      const next = prev.filter((i) => i.id !== id);
      saveHistory(next);
      return next;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  const chartInfo = useMemo(() => {
    if (activeTab === 'crypto') {
      const symbol = getCryptoTradingViewSymbol(
        cryptoPairId,
        cryptoCustomSymbol,
        selectedExchangeId,
      );
      const label =
        cryptoPairId === 'CUSTOM'
          ? cryptoCustomSymbol.trim().toUpperCase() || 'BTC/USDT'
          : getCryptoPresetById(cryptoPairId).symbol;
      return { symbol, label };
    }
    const symbol = getForexTradingViewSymbol(
      forexInstrumentId,
      forexCustomSymbol,
    );
    const label =
      forexInstrumentId === 'CUSTOM'
        ? forexCustomSymbol.trim().toUpperCase() || 'CUSTOM'
        : getInstrumentById(forexInstrumentId).label;
    return { symbol, label };
  }, [
    activeTab,
    cryptoPairId,
    cryptoCustomSymbol,
    selectedExchangeId,
    forexInstrumentId,
    forexCustomSymbol,
  ]);

  return (
    <div className="app-shell">
      <header className="sticky-nav">
        <div className="sticky-nav-inner">
          <a
            href="https://arkanumsport-create.github.io/forex-training-life"
            target="_blank"
            rel="noopener noreferrer"
            className="brand-link"
          >
            <div className="brand-logo-wrap">
              <img
                src="/logo.png"
                alt="ForexTraining Life"
                className="brand-logo-img"
              />
              <span className="brand-live-dot" aria-hidden="true" />
            </div>
            <div className="brand-text-col">
              <span className="brand-name">
                ForexTraining <span className="brand-gold">Life</span>
              </span>
              <span className="brand-sub">Калькулятор лота и риска</span>
            </div>
          </a>

          <button
            type="button"
            className="theme-pill"
            aria-label="Переключить цветовую тему"
            onClick={() =>
              setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
            }
          >
            {theme === 'dark' ? (
              <>
                <Sun size={15} />
                Тема: Тёмная
              </>
            ) : (
              <>
                <Moon size={15} />
                Тема: Светлая
              </>
            )}
          </button>
        </div>
      </header>

      <div className="app-container">
        <section className="hero-header">
          <h1 className="hero-title">
            Калькулятор <span className="hero-accent">размера позиции</span>
          </h1>
          <p className="hero-subtitle">
            Точный расчёт лота с учётом комиссий криптобирж (Maker/Taker) и
            ECN-счетов Форекс + живой график TradingView
          </p>

          <nav className="market-tabs" aria-label="Выбор рынка">
            <button
              type="button"
              className={`market-tab ${activeTab === 'crypto' ? 'active' : ''}`}
              onClick={() => handleTabChange('crypto')}
            >
              <Bitcoin size={17} />
              Криптовалюта
            </button>
            <button
              type="button"
              className={`market-tab ${activeTab === 'forex' ? 'active' : ''}`}
              onClick={() => handleTabChange('forex')}
            >
              <CandlestickChart size={17} />
              Форекс
            </button>
          </nav>
        </section>

        <main>
          {activeTab === 'crypto' ? (
            <CryptoCalculator
              onSaveHistory={handleSaveHistory}
              selectedExchangeId={selectedExchangeId}
              marketType={cryptoMarketType}
              onMarketTypeChange={(nextMarket) => {
                setCryptoMarketType(nextMarket);
                if (selectedExchangeId) {
                  applyExchangeRates(
                    selectedExchangeId,
                    nextMarket,
                    cryptoEntryType,
                  );
                }
              }}
              entryType={cryptoEntryType}
              onEntryTypeChange={(nextEntry) => {
                setCryptoEntryType(nextEntry);
                if (selectedExchangeId) {
                  applyExchangeRates(
                    selectedExchangeId,
                    cryptoMarketType,
                    nextEntry,
                  );
                }
              }}
              entryFeePercent={cryptoEntryFee}
              exitFeePercent={cryptoExitFee}
              onEntryFeeChange={(v) => {
                setCryptoEntryFee(v);
                setSelectedExchangeId(null);
              }}
              onExitFeeChange={(v) => {
                setCryptoExitFee(v);
                setSelectedExchangeId(null);
              }}
              onSelectExchange={applyExchangeRates}
              onInstrumentChange={(pairId, customSym) => {
                setCryptoPairId(pairId);
                if (customSym !== undefined) {
                  setCryptoCustomSymbol(customSym);
                }
              }}
            />
          ) : (
            <ForexCalculator
              onSaveHistory={handleSaveHistory}
              selectedBrokerId={selectedBrokerId}
              commissionPerLot={forexCommissionPerLot}
              onCommissionChange={(v) => {
                setForexCommissionPerLot(v);
                setSelectedBrokerId(null);
              }}
              onSelectBroker={handleSelectBroker}
              onInstrumentChange={(instId, customSym) => {
                setForexInstrumentId(instId);
                if (customSym !== undefined) {
                  setForexCustomSymbol(customSym);
                }
              }}
            />
          )}

          <TradingViewChart
            symbol={chartInfo.symbol}
            displayLabel={chartInfo.label}
            theme={theme}
          />

          <PartnerPlatforms
            market={activeTab}
            selectedExchangeId={selectedExchangeId}
            onApplyExchangeFee={(exId) =>
              applyExchangeRates(exId, cryptoMarketType, cryptoEntryType)
            }
            selectedBrokerId={selectedBrokerId}
            onApplyBrokerCommission={handleSelectBroker}
          />

          <HistoryPanel
            items={history}
            onDelete={handleDeleteHistory}
            onClear={handleClearHistory}
          />
        </main>
      </div>

      <footer className="app-footer">
        <div className="footer-credit">
          <img
            src="/logo.png"
            alt=""
            className="footer-logo-img"
            aria-hidden="true"
          />
          <span>
            Разработка by{' '}
            <a
              href="https://arkanumsport-create.github.io/forex-training-life"
              target="_blank"
              rel="noopener noreferrer"
            >
              ForexTraining Life
            </a>
          </span>
        </div>
        <div>
          Расчёты носят справочный характер. Перед открытием сделки проверяйте
          спецификацию контракта и комиссии вашего брокера или биржи.
        </div>
      </footer>
    </div>
  );
}

export default App;
