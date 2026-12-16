import { useEffect, useState } from 'react';
import { Bitcoin, Calculator, CandlestickChart, Moon, Sun } from 'lucide-react';
import { CryptoCalculator } from './components/CryptoCalculator';
import { ForexCalculator } from './components/ForexCalculator';
import { HistoryPanel } from './components/HistoryPanel';
import {
  loadHistory,
  prependHistoryItem,
  saveHistory,
  type HistoryItem,
  type MarketTab,
} from './types/history';

const TAB_STORAGE_KEY = 'lot_calculator_tab_v1';
const THEME_STORAGE_KEY = 'lot_calculator_theme_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<MarketTab>(() => {
    try {
      const saved = localStorage.getItem(TAB_STORAGE_KEY);
      return saved === 'forex' ? 'forex' : 'crypto';
    } catch {
      return 'crypto';
    }
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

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
        <header className="app-header">
          <div className="brand">
            <div className="brand-icon" aria-hidden="true">
              <Calculator size={22} />
            </div>
            <div>
              <h1 className="brand-title">Калькулятор лота</h1>
              <p className="brand-subtitle">
                Расчёт объёма позиции для Крипты и Форекс
              </p>
            </div>
          </div>

          <div className="header-controls">
            <nav className="market-tabs" aria-label="Выбор рынка">
              <button
                type="button"
                className={`market-tab ${activeTab === 'crypto' ? 'active' : ''}`}
                onClick={() => handleTabChange('crypto')}
              >
                <Bitcoin size={16} />
                Крипта
              </button>
              <button
                type="button"
                className={`market-tab ${activeTab === 'forex' ? 'active' : ''}`}
                onClick={() => handleTabChange('forex')}
              >
                <CandlestickChart size={16} />
                Форекс
              </button>
            </nav>

            <button
              type="button"
              className="icon-btn"
              aria-label={
                theme === 'dark'
                  ? 'Включить светлую тему'
                  : 'Включить тёмную тему'
              }
              title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <main>
          {activeTab === 'crypto' ? (
            <CryptoCalculator onSaveHistory={handleSaveHistory} />
          ) : (
            <ForexCalculator onSaveHistory={handleSaveHistory} />
          )}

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
