import { useEffect, useMemo, useState } from 'react';
import {
  Bitcoin,
  CandlestickChart,
  CheckCircle2,
  Download,
  Moon,
  Sun,
  X,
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
import { usePwaInstall } from './hooks/usePwaInstall';
import {
  LANG_OPTIONS,
  TRANSLATIONS,
  type AppLang,
} from './i18n/translations';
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
const LANG_STORAGE_KEY = 'tradesize_lang_v1';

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

  const [lang, setLang] = useState<AppLang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'es' || saved === 'ru') return saved;
      return 'ru';
    } catch {
      return 'ru';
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

  const {
    isStandalone,
    isIos,
    showGuide,
    setShowGuide,
    handleInstallClick,
  } = usePwaInstall();

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#090d16' : '#eef2f8');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang, t.docTitle]);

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
          {/* Слева: TradeSize логотип */}
          <div className="brand-link">
            <div className="brand-logo-wrap">
              <img
                src="./tradesize-logo.webp"
                alt="TradeSize"
                className="brand-logo-img"
              />
              <span className="brand-live-dot" aria-hidden="true" />
            </div>
            <div className="brand-text-col">
              <span className="brand-name">
                Trade<span className="brand-ts">Size</span>
              </span>
              <span className="brand-sub">{t.brandSubtitle}</span>
            </div>
          </div>

          {/* Центр (ПК): ко-брендинг VitaNEX Studio + ForexTraining.Life */}
          <a
            href="https://arkanumsport-create.github.io/forex-training-life"
            target="_blank"
            rel="noopener noreferrer"
            className="studio-co-badge"
          >
            <img
              src="./vitanex-logo.jpg"
              alt="VitaNEX Studio"
              className="mini-studio-icon mini-vitanex"
            />
            <span>VitaNEX Studio</span>
            <span className="studio-sep">×</span>
            <img
              src="./logo.png"
              alt="ForexTraining.Life"
              className="mini-studio-icon mini-ftl"
            />
            <span className="brand-gold">ForexTraining.Life</span>
          </a>

          {/* Справа: 3 языка + PWA Install + Тема */}
          <div className="nav-actions">
            <div className="lang-switcher" role="group" aria-label="Language">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-btn ${lang === opt.code ? 'active' : ''}`}
                  onClick={() => setLang(opt.code)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {isStandalone ? (
              <span className="pwa-installed-pill">
                <CheckCircle2 size={14} />
                {t.installedBadge}
              </span>
            ) : (
              <button
                type="button"
                className="pwa-install-btn"
                onClick={handleInstallClick}
              >
                <Download size={14} />
                <span className="pwa-btn-label">{t.installApp}</span>
              </button>
            )}

            <button
              type="button"
              className="theme-pill"
              aria-label={t.themeToggleAria}
              onClick={() =>
                setTheme((cur) => (cur === 'dark' ? 'light' : 'dark'))
              }
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={15} />
                  <span className="theme-label">{t.themeDark}</span>
                </>
              ) : (
                <>
                  <Moon size={15} />
                  <span className="theme-label">{t.themeLight}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {showGuide && !isStandalone && (
          <div className="pwa-guide-banner" role="status">
            <span>{isIos ? t.pwaGuideIos : t.pwaGuideDesktop}</span>
            <button
              type="button"
              className="icon-btn"
              style={{ width: 30, height: 30 }}
              aria-label={t.closeLabel}
              onClick={() => setShowGuide(false)}
            >
              <X size={14} />
            </button>
          </div>
        )}
      </header>

      <div className="app-container">
        <section className="hero-header">
          <h1 className="hero-title">
            {t.heroTitleStart}
            <span className="hero-accent">{t.heroTitleAccent}</span>
          </h1>
          <p className="hero-subtitle">{t.heroSubtitle}</p>

          <nav className="market-tabs" aria-label={t.marketCrypto}>
            <button
              type="button"
              className={`market-tab ${activeTab === 'crypto' ? 'active' : ''}`}
              onClick={() => handleTabChange('crypto')}
            >
              <Bitcoin size={17} />
              {t.marketCrypto}
            </button>
            <button
              type="button"
              className={`market-tab ${activeTab === 'forex' ? 'active' : ''}`}
              onClick={() => handleTabChange('forex')}
            >
              <CandlestickChart size={17} />
              {t.marketForex}
            </button>
          </nav>
        </section>

        <main>
          {activeTab === 'crypto' ? (
            <CryptoCalculator
              lang={lang}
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
              lang={lang}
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
            lang={lang}
          />

          <PartnerPlatforms
            market={activeTab}
            lang={lang}
            selectedExchangeId={selectedExchangeId}
            onApplyExchangeFee={(exId) =>
              applyExchangeRates(exId, cryptoMarketType, cryptoEntryType)
            }
            selectedBrokerId={selectedBrokerId}
            onApplyBrokerCommission={handleSelectBroker}
          />

          <HistoryPanel
            items={history}
            lang={lang}
            onDelete={handleDeleteHistory}
            onClear={handleClearHistory}
          />
        </main>
      </div>

      <footer className="app-footer">
        <div className="footer-credit">
          <span>{t.footerDevelopedBy}</span>
          <span className="footer-brand-pill">
            <img
              src="./vitanex-logo.jpg"
              alt="VitaNEX Studio"
              className="footer-logo-img mini-vitanex"
            />
            <strong>VitaNEX Studio</strong>
          </span>
          <span>{t.footerFor}</span>
          <a
            href="https://arkanumsport-create.github.io/forex-training-life"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-brand-pill"
          >
            <img
              src="./logo.png"
              alt="ForexTraining.Life"
              className="footer-logo-img mini-ftl"
            />
            <span>ForexTraining.Life</span>
          </a>
        </div>
        <div>{t.footerDisclaimer}</div>
      </footer>
    </div>
  );
}

export default App;
