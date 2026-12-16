import { useMemo, useState } from 'react';
import { CandlestickChart, ChevronDown, ChevronUp } from 'lucide-react';
import { TRANSLATIONS, type AppLang } from '../i18n/translations';

interface TradingViewChartProps {
  symbol: string;
  displayLabel: string;
  theme: 'dark' | 'light';
  lang: AppLang;
}

type TvInterval = '15' | '60' | '240' | 'D';

export function TradingViewChart({
  symbol,
  displayLabel,
  theme,
  lang,
}: TradingViewChartProps) {
  const [interval, setInterval] = useState<TvInterval>('60');
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const t = TRANSLATIONS[lang];

  const intervals: { value: TvInterval; label: string }[] = [
    { value: '15', label: t.tf15m },
    { value: '60', label: t.tf1h },
    { value: '240', label: t.tf4h },
    { value: 'D', label: t.tf1d },
  ];

  const srcDoc = useMemo(() => {
    const bg = theme === 'dark' ? '#111724' : '#ffffff';
    const grid =
      theme === 'dark'
        ? 'rgba(255, 255, 255, 0.05)'
        : 'rgba(24, 27, 32, 0.06)';
    const widgetConfig = JSON.stringify({
      autosize: true,
      symbol,
      interval,
      timezone: 'Etc/UTC',
      theme,
      style: '1',
      locale: lang,
      allow_symbol_change: true,
      calendar: false,
      hide_top_toolbar: false,
      hide_side_toolbar: false,
      withdateranges: true,
      save_image: false,
      backgroundColor: bg,
      gridColor: grid,
      support_host: 'https://www.tradingview.com',
    });

    return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: ${bg}; }
      .tradingview-widget-container { width: 100%; height: 100%; }
      .tradingview-widget-container__widget { width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <div class="tradingview-widget-container">
      <div class="tradingview-widget-container__widget"></div>
      <script type="text/javascript" src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js" async>
        ${widgetConfig}
      </script>
    </div>
  </body>
</html>`;
  }, [symbol, interval, theme, lang]);

  return (
    <section className="card chart-card" aria-label={t.chartTitle}>
      <div className="chart-header">
        <div className="chart-title-wrap">
          <h2 className="card-title">
            <CandlestickChart size={18} />
            {t.chartTitle}
          </h2>
          <span className="badge badge-neutral num">{symbol}</span>
          {displayLabel && (
            <span className="field-hint">{displayLabel}</span>
          )}
        </div>

        <div className="chart-controls">
          {!collapsed && (
            <div className="segmented" style={{ width: 190 }}>
              {intervals.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`seg-btn ${interval === item.value ? 'active' : ''}`}
                  style={{ padding: '5px 8px', fontSize: '0.78rem' }}
                  onClick={() => setInterval(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setCollapsed((c) => !c)}
          >
            {collapsed ? (
              <>
                <ChevronDown size={14} />
                {t.showChart}
              </>
            ) : (
              <>
                <ChevronUp size={14} />
                {t.collapseChart}
              </>
            )}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="chart-container">
          <iframe
            key={`${symbol}-${interval}-${theme}-${lang}`}
            title={`${t.chartTitle} ${symbol}`}
            srcDoc={srcDoc}
            style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
            loading="lazy"
          />
        </div>
      )}
    </section>
  );
}
