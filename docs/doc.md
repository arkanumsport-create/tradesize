# Шпаргалка по командам — Калькулятор лота

Все команды запускать в PowerShell из папки `D:\Projects\LotCalculator` (используйте `npm.cmd`, если `npm.ps1` ограничен политикой PowerShell).

```powershell
Set-Location 'D:\Projects\LotCalculator'

# Установка зависимостей (кэш на D:\.npm-cache через .npmrc)
npm.cmd install

# Запуск в режиме разработки
npm.cmd run dev

# Запуск unit-тестов (Vitest)
npm.cmd test

# Production-сборка (TypeScript + Vite)
npm.cmd run build

# Предпросмотр собранного сайта
npm.cmd run preview
```

## Как заменить партнёрские ссылки бирж и брокеров
Откройте файл `src/config/platforms.ts` и замените значение поля `url` у нужной площадки:
- Криптобиржи (`CRYPTO_EXCHANGES`): `binance`, `bybit`, `okx` (также можно менять `takerFeePercent`).
- Форекс-брокеры (`FOREX_BROKERS`): `roboforex`, `amarkets`, `exness`.

## Деплой на GitHub Pages (`https://arkanumsport-create.github.io/tradesize/`)
В проекте настроен автодеплой через `.github/workflows/deploy-pages.yml` при пуше в ветку `main`.
1. Создайте пустой публичный репозиторий `tradesize` на GitHub в аккаунте `arkanumsport-create`.
2. Выполните:
```powershell
Set-Location 'D:\Projects\LotCalculator'
git push -u origin main
```
3. В настройках репозитория **Settings → Pages → Build and deployment → Source** выберите **GitHub Actions** (если ещё не выбрано). Через ~1 минуту сайт будет доступен по HTTPS: `https://arkanumsport-create.github.io/tradesize/`.

## Памятка по экономии токенов и выбору моделей
- Перед началом новой сессии прочитайте `docs/progress.md` и `docs/architecture.md`.
- Для рутины и мелких правок используйте самую лёгкую модель (`flash_lite`), для стандартной разработки и тестов — `flash`, а старшую модель (`pro`) подключайте только для сложной архитектуры или глубокой отладки.
