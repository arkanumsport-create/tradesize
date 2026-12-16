import { Clock, Trash2, X } from 'lucide-react';
import type { HistoryItem } from '../types/history';

interface HistoryPanelProps {
  items: HistoryItem[];
  onDelete: (id: string) => void;
  onClear: () => void;
}

export function HistoryPanel({ items, onDelete, onClear }: HistoryPanelProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="card history-card" aria-label="История расчётов">
      <div className="card-header">
        <h2 className="card-title">
          <Clock size={17} />
          История расчётов ({items.length})
        </h2>
        <button type="button" className="btn" onClick={onClear}>
          <Trash2 size={14} />
          Очистить
        </button>
      </div>

      <div className="history-list">
        {items.map((item) => (
          <div key={item.id} className="history-item">
            <div className="history-main">
              <span
                className={`badge ${
                  item.market === 'crypto' ? 'badge-neutral' : 'badge-long'
                }`}
              >
                {item.market === 'crypto' ? 'Крипта' : 'Форекс'}
              </span>
              <strong>{item.symbol}</strong>
              <span className="history-meta">{item.directionLabel}</span>
              <span className="num">
                <strong>{item.primaryMetric}</strong>
              </span>
              <span className="history-meta num">{item.secondaryMetric}</span>
              <span className="history-meta num">
                Риск: {item.riskText} · SL: {item.slText}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="history-meta num">{item.createdAt}</span>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 30, height: 30 }}
                aria-label="Удалить запись"
                onClick={() => onDelete(item.id)}
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
