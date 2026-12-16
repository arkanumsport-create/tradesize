import { useEffect, useState } from 'react';
import {
  Bitcoin,
  Calculator,
  CandlestickChart,
  Moon,
  Sparkles,
} from 'lucide-react';
import { CryptoCalculator } from './components/CryptoCalculator';
import { ForexCalculator } from './components/ForexCalculator';
import { HistoryPanel } from './components/HistoryPanel';
import { PartnerPlatforms } from './components/PartnerPlatforms';
import {
  loadHistory,
  prependHistoryItem,
  saveHistory,
  type HistoryItem,
  type MarketTab,
} from './types/history';

type AppTheme = 'dark' | 'vitanex';

const TAB_STORAGE_KEY = 'lot_calculator_tab_v1';
const THEME_STORAGE_KEY = 'lot_calculator_theme_v2';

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
      return saved === 'vitanex' ? 'vitanex' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedExchangeId, setSelectedExchangeId] = useState<string | null>(
    'binance',
  );
  const [cryptoFeePercent, setCryptoFeePercent] = useState<string>('0.05');
  const [history, setHistory] = useState<HistoryItem[]>(() => loadHistory());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const handleTabChange = (tab: MarketTab) => {
    setActiveTab(tab);
    try {
      localStorage.setItem(TAB_STORAGE_KEY, tab);
    } catch {
      // ignore
    }
  };

  const handleSelectExchange = (exchangeId: string, feePercent: number) => {
    setSelectedExchangeId(exchangeId);
    setCryptoFeePercent(String(feePercent));
  };

  const handleFeePercentChange = (value: string) => {
    setCryptoFeePercent(value);
    setSelectedExchangeId(null);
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

  return (
    <div className="app-shell">
      <div className="app-container">
        <div className="topbar">
          <div className="brand-mini">
            <span className="brand-icon" aria-hidden="true">
              <Calculator size={18} />
            </span>
            <span>Калькулятор лота</span>
          </div>

          <button
            type="button"
            className="theme-pill"
            aria-label="Переключить цветовую тему"
            onClick={() =>
              setTheme((t) => (t === 'dark' ? 'vitanex' : 'dark'))
            }
          >
            {theme === 'dark' ? (
              <>
                <Sparkles size={15} />
                Тема: Тёмная · Золото
              </>
            ) : (
              <>
                <Moon size={15} />
                Тема: Светлая · Vitanex
              </>
            )}
          </button>
        </div>

        <header className="hero-header">
          <h1 className="hero-title">Калькулятор размера позиции</h1>
          <p className="hero-subtitle">
            Быстрый расчёт объёма сделки, риска, маржи и целей Take Profit для
            криптобирж и рынка Форекс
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
        </header>

        <main>
          {activeTab === 'crypto' ? (
            <CryptoCalculator
              onSaveHistory={handleSaveHistory}
              selectedExchangeId={selectedExchangeId}
              feePercent={cryptoFeePercent}
              onFeePercentChange={handleFeePercentChange}
              onSelectExchange={handleSelectExchange}
            />
          ) : (
            <ForexCalculator onSaveHistory={handleSaveHistory} />
          )}

          <PartnerPlatforms
            market={activeTab}
            selectedExchangeId={selectedExchangeId}
            onApplyExchangeFee={handleSelectExchange}
          />

          <HistoryPanel
            items={history}
            onDelete={handleDeleteHistory}
            onClear={handleClearHistory}
          />
        </main>
      </div>

      <footer className="app-footer">
        Расчёты носят справочный характер. Перед открытием сделки проверяйте
        спецификацию контракта и комиссии вашего брокера или биржи.
      </footer>
    </div>
  );
}

export default App;
