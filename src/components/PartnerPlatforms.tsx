import { Check, ExternalLink, Percent } from 'lucide-react';
import { CRYPTO_EXCHANGES, FOREX_BROKERS } from '../config/platforms';
import type { MarketTab } from '../types/history';

interface PartnerPlatformsProps {
  market: MarketTab;
  selectedExchangeId?: string | null;
  onApplyExchangeFee?: (exchangeId: string, feePercent: number) => void;
}

export function PartnerPlatforms({
  market,
  selectedExchangeId,
  onApplyExchangeFee,
}: PartnerPlatformsProps) {
  const isCrypto = market === 'crypto';

  return (
    <section
      className="platforms-section"
      aria-label={
        isCrypto ? 'Проверенные криптобиржи' : 'Популярные Форекс-брокеры'
      }
    >
      <div className="platforms-header">
        <h2 className="platforms-title">
          {isCrypto
            ? 'Проверенные криптобиржи'
            : 'Популярные Форекс-брокеры'}
        </h2>
        <p className="platforms-subtitle">
          {isCrypto
            ? 'Подставьте комиссию биржи в расчёт одним кликом или перейдите к торговле'
            : 'Надёжные брокеры с поддержкой русского, английского и испанского языков'}
        </p>
      </div>

      <div className="platforms-grid">
        {isCrypto
          ? CRYPTO_EXCHANGES.map((ex) => {
              const isSelected = selectedExchangeId === ex.id;
              return (
                <article
                  key={ex.id}
                  className={`platform-card ${isSelected ? 'platform-card-active' : ''}`}
                >
                  <div className="platform-top">
                    <h3 className="platform-name">{ex.name}</h3>
                    <span className="platform-meta-pill">
                      с {ex.founded} · {ex.languages}
                    </span>
                  </div>
                  <p className="platform-tagline">{ex.tagline}</p>
                  <div className="platform-spec num">
                    Комиссия Taker: <strong>{ex.takerFeePercent}%</strong>
                  </div>
                  <div className="platform-actions">
                    {onApplyExchangeFee && (
                      <button
                        type="button"
                        className={`btn btn-sm ${isSelected ? 'btn-primary' : ''}`}
                        onClick={() =>
                          onApplyExchangeFee(ex.id, ex.takerFeePercent)
                        }
                      >
                        {isSelected ? (
                          <Check size={14} />
                        ) : (
                          <Percent size={14} />
                        )}
                        {isSelected
                          ? 'Комиссия выбрана'
                          : 'Подставить комиссию'}
                      </button>
                    )}
                    <a
                      href={ex.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm platform-link"
                    >
                      Перейти
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              );
            })
          : FOREX_BROKERS.map((broker) => (
              <article key={broker.id} className="platform-card">
                <div className="platform-top">
                  <h3 className="platform-name">{broker.name}</h3>
                  <span className="platform-meta-pill">
                    с {broker.founded} · {broker.languages}
                  </span>
                </div>
                <p className="platform-tagline">{broker.tagline}</p>
                <div className="platform-spec">
                  Счета: <strong>{broker.accountTypes}</strong>
                </div>
                <div className="platform-actions">
                  <a
                    href={broker.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-primary platform-link-full"
                  >
                    {broker.ctaLabel}
                    <ExternalLink size={14} />
                  </a>
                </div>
              </article>
            ))}
      </div>
    </section>
  );
}
