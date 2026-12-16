# Архитектура — Калькулятор лота (`LotCalculator`)

## Стек технологий
- **Frontend:** React 19 + TypeScript + Vite 6
- **Иконки:** `lucide-react`
- **Шрифты и темы:** `Geologica` (заголовки `500`, основной текст) + `JetBrains Mono` (`tabular-nums` для чисел); глубокий атмосферный фон с радиальной подсветкой и glassmorphism-карточками в палитре **ForexTraining Life** (`#090d16` + золото `#F5B041` в тёмной теме, `#eef2f8` + `#d48c1c` в светлой)
- **График:** встроенный виджет **TradingView** (`src/components/TradingViewChart.tsx`), по умолчанию `BINANCE:BTCUSDT` для Крипты и `FX:EURUSD` для Форекс
- **Партнёрские площадки:** единый конфиг `src/config/platforms.ts` + векторные логотипы `src/components/PlatformLogo.tsx` (Binance, Bybit, OKX; RoboForex, AMarkets, Exness) с учётом реальных комиссий Maker/Taker и ECN
- **Брендинг и PWA:** приложение **TradeSize**, полноценный PWA (`public/manifest.json`, `public/sw.js`, PNG-иконки `public/icons/`), логотип `public/tradesize-logo.webp` + мини-иконки **VitaNEX Studio** (`public/vitanex-logo.jpg`) и **ForexTraining.Life** (`public/logo.png`)
- **Языки:** русский (`ru`), английский (`en`) и испанский (`es`) в `src/i18n/translations.ts` + локализация чисел и графика TradingView
- **Тесты:** Vitest (`src/calculators/__tests__/calculators.test.ts`)
- **Хранение состояния:** `localStorage` (активная вкладка, тема, история последних 10 расчётов)

## Структура проекта
```text
D:\Projects\LotCalculator\
├── .agents/rules/project-standards.md  # Переносимые стандарты проекта
├── docs/                               # Документация и статус (читать первым делом)
│   ├── architecture.md
│   ├── doc.md
│   ├── imgs/
│   ├── private/                        # В .gitignore (секреты)
│   ├── progress.md
│   └── tz.md
├── public/
│   ├── icons/                          # PWA-иконки 192x192, 512x512, apple-touch-icon
│   ├── logo.png                        # Зелёная иконка ForexTraining.Life
│   ├── manifest.json                   # PWA-манифест TradeSize
│   ├── sw.js                           # Service Worker (офлайн-кэш)
│   ├── tradesize-logo.webp             # Логотип TradeSize
│   └── vitanex-logo.jpg                # Логотип VitaNEX Studio
├── src/
│   ├── calculators/
│   │   ├── __tests__/calculators.test.ts
│   │   ├── crypto.ts                   # Чистый движок расчёта для крипты (Фьючерсы / Спот)
│   │   └── forex.ts                    # Чистый движок расчёта для форекс
│   ├── components/
│   │   ├── CryptoCalculator.tsx
│   │   ├── ForexCalculator.tsx
│   │   ├── HistoryPanel.tsx
│   │   ├── PartnerPlatforms.tsx        # Цветные карточки криптобирж и Форекс-брокеров
│   │   ├── PlatformLogo.tsx            # Векторные логотипы площадок в угол карточек
│   │   └── TradingViewChart.tsx        # Встроенный график TradingView
│   ├── config/
│   │   └── platforms.ts                # Ссылки и комиссии бирж/брокеров (править здесь)
│   ├── hooks/
│   │   └── usePwaInstall.ts            # Обработка установки PWA на Android / iOS / ПК
│   ├── i18n/
│   │   └── translations.ts             # Словари RU / EN / ES
│   ├── styles/index.css
│   ├── types/history.ts
│   ├── utils/
│   │   ├── format.ts
│   │   └── tradingViewSymbol.ts        # Маппинг тикеров в формат TradingView
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── .npmrc                              # cache=D:\.npm-cache
├── GEMINI.md
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Принципы архитектуры
1. **Изоляция бизнес-логики:** модули `src/calculators/crypto.ts` и `src/calculators/forex.ts` не зависят от React/DOM и покрыты unit-тестами.
2. **Безопасность расчётов:** любая некорректная комбинация входов (нулевые цены, SL не с той стороны, отрицательный депозит) возвращает структурированную ошибку без `NaN` и `Infinity`.
