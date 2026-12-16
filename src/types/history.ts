export type MarketTab = 'crypto' | 'forex';

export interface HistoryItem {
  id: string;
  market: MarketTab;
  symbol: string;
  directionLabel: string;
  primaryMetric: string;
  secondaryMetric: string;
  riskText: string;
  slText: string;
  createdAt: string;
}

const STORAGE_KEY = 'lot_calculator_history_v1';
const MAX_HISTORY_ITEMS = 10;

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(items: HistoryItem[]): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)),
    );
  } catch {
    // Игнорируем ограничения квоты localStorage
  }
}

export function prependHistoryItem(
  current: HistoryItem[],
  item: Omit<HistoryItem, 'id' | 'createdAt'>,
): HistoryItem[] {
  const newItem: HistoryItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
  const next = [newItem, ...current].slice(0, MAX_HISTORY_ITEMS);
  saveHistory(next);
  return next;
}
