# Архитектура — Калькулятор лота (`LotCalculator`)

## Стек технологий
- **Frontend:** React 19 + TypeScript + Vite 6
- **Иконки:** `lucide-react`
- **Шрифты и темы:** `Geologica` (заголовки `500`, основной текст) + `JetBrains Mono` (`tabular-nums` для чисел); две мягкие темы — **Тёмная · Золото** (`#212529` + `#F5B041`) по умолчанию и **Светлая · Vitanex** (белый + мягкий фиолетовый `#6D5CE7` и бирюзовый `#14B8A6`)
- **Партнёрские площадки:** единый конфиг `src/config/platforms.ts` (3 криптобиржи: Binance, Bybit, OKX; 3 Форекс-брокера: RoboForex, AMarkets, Exness)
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
├── src/
│   ├── calculators/
│   │   ├── __tests__/calculators.test.ts
│   │   ├── crypto.ts                   # Чистый движок расчёта для крипты (Фьючерсы / Спот)
│   │   └── forex.ts                    # Чистый движок расчёта для форекс
│   ├── components/
│   │   ├── CryptoCalculator.tsx
│   │   ├── ForexCalculator.tsx
│   │   ├── HistoryPanel.tsx
│   │   └── PartnerPlatforms.tsx        # Карточки криптобирж и Форекс-брокеров
│   ├── config/
│   │   └── platforms.ts                # Ссылки и комиссии бирж/брокеров (править здесь)
│   ├── styles/index.css
│   ├── types/history.ts
│   ├── utils/format.ts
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
