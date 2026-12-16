import type { CSSProperties } from 'react';
import { Check, ExternalLink, Percent } from 'lucide-react';
import { CRYPTO_EXCHANGES, FOREX_BROKERS } from '../config/platforms';
import type { MarketTab } from '../types/history';
import { PlatformLogo } from './PlatformLogo';

interface PartnerPlatformsProps {
  market: MarketTab;
  selectedExchangeId?: string | null;
  onApplyExchangeFee?: (exchangeId: string) => void;
  selectedBrokerId?: string | null;
  onApplyBrokerCommission?: (brokerId: string, commissionPerLot: number) => void;
}

export function PartnerPlatforms({
  market,
  selectedExchangeId,
  onApplyExchangeFee,
  selectedBrokerId,
  onApplyBrokerCommission,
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
            ? 'Подставьте реальные комиссии Maker/Taker нужной биржи в расчёт или перейдите к торговле'
            : 'Надёжные брокеры с поддержкой русского, английского и испанского языков и ECN-счетами'}
        </p>
      </div>

      <div className="platforms-grid">
        {isCrypto
          ? CRYPTO_EXCHANGES.map((ex) => {
              const isSelected = selectedExchangeId === ex.id;
              return (
                <article
                  key={ex.id}
                  style={{ '--brand-color': ex.brandColor } as CSSProperties}
                  className={`platform-card ${isSelected ? 'platform-card-active' : ''}`}
                >
                  <div className="platform-top">
                    <div className="platform-heading">
                      <h3 className="platform-name">{ex.name}</h3>
                      <span className="platform-meta-pill">
                        с {ex.founded} · {ex.languages}
                      </span>
                    </div>
                    <div className="platform-corner-logo">
                      <PlatformLogo id={ex.id} size={42} />
                    </div>
                  </div>

                  <p className="platform-tagline">{ex.tagline}</p>

                  <div className="platform-spec num">
                    Futures: <strong>{ex.futuresMakerFee}%</strong> Maker /{' '}
                    <strong>{ex.futuresTakerFee}%</strong> Taker · Spot:{' '}
                    <strong>{ex.spotTakerFee}%</strong>
                  </div>

                  <div className="platform-actions">
                    {onApplyExchangeFee && (
                      <button
                        type="button"
                        className={`btn btn-sm ${isSelected ? 'btn-primary' : ''}`}
                        onClick={() => onApplyExchangeFee(ex.id)}
                      >
                        {isSelected ? (
                          <Check size={14} />
                        ) : (
                          <Percent size={14} />
                        )}
                        {isSelected ? 'Выбрана' : 'Комиссии биржи'}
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
          : FOREX_BROKERS.map((broker) => {
              const isSelected = selectedBrokerId === broker.id;
              return (
                <article
                  key={broker.id}
                  style={
                    { '--brand-color': broker.brandColor } as CSSProperties
                  }
                  className={`platform-card ${isSelected ? 'platform-card-active' : ''}`}
                >
                  <div className="platform-top">
                    <div className="platform-heading">
                      <h3 className="platform-name">{broker.name}</h3>
                      <span className="platform-meta-pill">
                        с {broker.founded} · {broker.languages}
                      </span>
                    </div>
                    <div className="platform-corner-logo">
                      <PlatformLogo id={broker.id} size={42} />
                    </div>
                  </div>

                  <p className="platform-tagline">{broker.tagline}</p>

                  <div className="platform-spec num">
                    Счета: <strong>{broker.accountTypes}</strong> · ECN от{' '}
                    <strong>${broker.ecnCommissionPerLot}/лот</strong>
                  </div>

                  <div className="platform-actions">
                    {onApplyBrokerCommission && (
                      <button
                        type="button"
                        className={`btn btn-sm ${isSelected ? 'btn-primary' : ''}`}
                        onClick={() =>
                          onApplyBrokerCommission(
                            broker.id,
                            broker.ecnCommissionPerLot,
                          )
                        }
                      >
                        {isSelected ? (
                          <Check size={14} />
                        ) : (
                          <Percent size={14} />
                        )}
                        {isSelected
                          ? `ECN $${broker.ecnCommissionPerLot}`
                          : `ECN $${broker.ecnCommissionPerLot}/лот`}
                      </button>
                    )}
                    <a
                      href={broker.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm platform-link"
                    >
                      {broker.ctaLabel}
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </article>
              );
            })}
      </div>
    </section>
  );
}
