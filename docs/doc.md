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

## Памятка по экономии токенов и выбору моделей
- Перед началом новой сессии прочитайте `docs/progress.md` и `docs/architecture.md`.
- Для рутины и мелких правок используйте самую лёгкую модель (`flash_lite`), для стандартной разработки и тестов — `flash`, а старшую модель (`pro`) подключайте только для сложной архитектуры или глубокой отладки.
