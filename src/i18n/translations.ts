import type { CryptoWarning } from '../calculators/crypto';
import type { ForexCategory, ForexWarning } from '../calculators/forex';

export type AppLang = 'ru' | 'en' | 'es';

export const LANG_OPTIONS: { code: AppLang; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

export interface TranslationDict {
  docTitle: string;
  brandSubtitle: string;
  studioBadgePrefix: string;
  studioBadgeConnector: string;
  themeDark: string;
  themeLight: string;
  themeToggleAria: string;
  installApp: string;
  installedBadge: string;
  pwaGuideIos: string;
  pwaGuideDesktop: string;
  closeLabel: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  marketCrypto: string;
  marketForex: string;
  // Crypto calculator
  cryptoParamsTitle: string;
  futures: string;
  spot: string;
  tradingPair: string;
  customPair: string;
  customPairPlaceholder: string;
  deposit: string;
  riskPerTrade: string;
  direction: string;
  longBuy: string;
  shortSell: string;
  leverage: string;
  spot1x: string;
  entryPrice: string;
  stopLoss: string;
  priceUnit: string;
  takeProfit: string;
  optional: string;
  optionalPlaceholder: string;
  includeExchangeFee: string;
  entryOrderLabel: string;
  exitSlLabel: string;
  limitLabel: string;
  marketLabel: string;
  positionSize: string;
  dealVolume: string;
  requiredMargin: string;
  ofDeposit: string;
  riskAmountWithFee: string;
  feeLabel: string;
  distanceLabel: string;
  liquidationApprox: string;
  maxLevForStop: string;
  recLeveragePrefix: string;
  rrAndTargets: string;
  roeOnMargin: string;
  netWithFeesNote: string;
  tpPriceCol: string;
  moveCol: string;
  netProfitCol: string;
  copyResult: string;
  copied: string;
  saveToHistory: string;
  cryptoWarnings: Record<CryptoWarning['code'], string>;
  // Forex calculator
  forexParamsTitle: string;
  accountBalance: string;
  instrument: string;
  accountLeverage: string;
  ticker: string;
  contractSize1Lot: string;
  pipSize: string;
  slInputMethod: string;
  inPips: string;
  byPrices: string;
  slPipsLabel: string;
  pipsShort: string;
  currentRate: string;
  conversionRate: string;
  conversionHint: string;
  ecnCommissionLabel: string;
  perLotSuffix: string;
  recommendedLotSize: string;
  lotUnit: string;
  miniLabel: string;
  microLabel: string;
  unitsLabel: string;
  pipValueLabel: string;
  oneLotShort: string;
  ofBalance: string;
  contractLabel: string;
  levShort: string;
  rrTargetsForex: string;
  pipsCol: string;
  profitCol: string;
  forexCategories: Record<ForexCategory, string>;
  forexWarnings: Record<ForexWarning['code'], string>;
  // Chart
  chartTitle: string;
  tf15m: string;
  tf1h: string;
  tf4h: string;
  tf1d: string;
  showChart: string;
  collapseChart: string;
  // Platforms
  exchangesTitle: string;
  exchangesSubtitle: string;
  brokersTitle: string;
  brokersSubtitle: string;
  sinceYear: string;
  applyExchangeFees: string;
  selectedLabel: string;
  accountsLabel: string;
  ecnFromLabel: string;
  goToPlatform: string;
  exchangeTaglines: Record<string, string>;
  brokerTaglines: Record<string, string>;
  // History & Footer
  historyTitle: string;
  clearHistory: string;
  deleteEntry: string;
  riskPrefix: string;
  footerDevelopedBy: string;
  footerFor: string;
  footerDisclaimer: string;
}

export const TRANSLATIONS: Record<AppLang, TranslationDict> = {
  ru: {
    docTitle: 'TradeSize — Калькулятор лота и позиции',
    brandSubtitle: 'Калькулятор лота и позиции',
    studioBadgePrefix: 'Разработано',
    studioBadgeConnector: 'специально для',
    themeDark: 'Тёмная',
    themeLight: 'Светлая',
    themeToggleAria: 'Переключить цветовую тему',
    installApp: 'Установить PWA',
    installedBadge: 'PWA активно',
    pwaGuideIos:
      'На iPhone / iPad: нажмите «Поделиться» в Safari и выберите «На экран «Домой»».',
    pwaGuideDesktop:
      'На Android / ПК: откройте меню браузера (⋮) и нажмите «Установить приложение TradeSize».',
    closeLabel: 'Закрыть',
    heroTitleStart: 'Калькулятор ',
    heroTitleAccent: 'размера позиции',
    heroSubtitle:
      'Точный расчёт лота с учётом комиссий криптобирж (Maker/Taker) и ECN-счетов Форекс + живой график TradingView',
    marketCrypto: 'Криптовалюта',
    marketForex: 'Форекс',

    cryptoParamsTitle: 'Параметры сделки (Крипта)',
    futures: 'Фьючерсы',
    spot: 'Спот',
    tradingPair: 'Торговая пара',
    customPair: 'Своя пара',
    customPairPlaceholder: 'Например, AVAX/USDT',
    deposit: 'Депозит',
    riskPerTrade: 'Риск на сделку',
    direction: 'Направление',
    longBuy: 'Long (Покупка)',
    shortSell: 'Short (Продажа)',
    leverage: 'Плечо',
    spot1x: '(Спот 1x)',
    entryPrice: 'Цена входа',
    stopLoss: 'Stop Loss',
    priceUnit: 'Цена',
    takeProfit: 'Take Profit',
    optional: '(опц.)',
    optionalPlaceholder: 'Необязательно',
    includeExchangeFee: 'Учитывать комиссию биржи (вход + выход по SL)',
    entryOrderLabel: 'Вход',
    exitSlLabel: 'Выход SL (Taker)',
    limitLabel: 'Лимит',
    marketLabel: 'Рынок',
    positionSize: 'Размер позиции',
    dealVolume: 'Объём сделки',
    requiredMargin: 'Необходимая маржа',
    ofDeposit: 'от депозита',
    riskAmountWithFee: 'Сумма риска (с комиссией)',
    feeLabel: 'комиссия',
    distanceLabel: 'Дистанция',
    liquidationApprox: 'Цена ликвидации (~)',
    maxLevForStop: 'Макс. плечо под стоп',
    recLeveragePrefix: 'Реком. плечо: до',
    rrAndTargets: 'Risk / Reward и цели Take Profit',
    roeOnMargin: 'ROE на маржу',
    netWithFeesNote: 'чистыми с учётом комиссий',
    tpPriceCol: 'Цена TP',
    moveCol: 'Движение',
    netProfitCol: 'Чистая прибыль',
    copyResult: 'Копировать расчёт',
    copied: 'Скопировано',
    saveToHistory: 'Сохранить в историю',
    cryptoWarnings: {
      liquidation_before_sl:
        'Ликвидация наступит раньше Stop Loss! Снизьте плечо или расширьте маржу.',
      margin_exceeded:
        'Необходимая маржа/объём превышает доступный депозит. Уменьшите риск или скорректируйте плечо.',
      high_risk:
        'Высокий риск на сделку (> 5% от депозита). Рекомендуется 0.5–2%.',
    },

    forexParamsTitle: 'Параметры сделки (Форекс)',
    accountBalance: 'Баланс счёта',
    instrument: 'Инструмент',
    accountLeverage: 'Плечо счёта',
    ticker: 'Тикер',
    contractSize1Lot: 'Контракт (1 лот)',
    pipSize: 'Размер 1 пункта',
    slInputMethod: 'Способ задания Stop Loss',
    inPips: 'В пунктах',
    byPrices: 'По ценам',
    slPipsLabel: 'Stop Loss (пункты)',
    pipsShort: 'п.',
    currentRate: 'Текущий курс',
    conversionRate: 'Курс конвертации',
    conversionHint: 'Курс котируемой валюты к валюте счёта',
    ecnCommissionLabel: 'Комиссия брокера за 1.00 лот (круг ECN / Raw)',
    perLotSuffix: '/лот',
    recommendedLotSize: 'Рекомендуемый размер лота',
    lotUnit: 'лота',
    miniLabel: 'Мини',
    microLabel: 'Микро',
    unitsLabel: 'Units',
    pipValueLabel: 'Стоимость 1 пункта',
    oneLotShort: '1.00 лот =',
    ofBalance: 'от баланса',
    contractLabel: 'Контракт',
    levShort: 'плечо',
    rrTargetsForex: 'Risk / Reward и ориентиры TP',
    pipsCol: 'Пункты',
    profitCol: 'Прибыль',
    forexCategories: {
      majors: 'Мажоры',
      jpy: 'Йеновые пары',
      crosses: 'Кроссы',
      metals: 'Металлы',
      indices: 'Индексы',
      custom: 'Свой инструмент',
    },
    forexWarnings: {
      high_risk:
        'Высокий риск на сделку (> 5% от баланса). Рекомендуется 0.5–2%.',
      margin_exceeded:
        'Требуемая маржа превышает баланс счёта. Уменьшите риск или увеличьте плечо.',
      below_min_lot:
        'Расчётный лот меньше 0.01 (минимальный микро-лот у большинства брокеров).',
    },

    chartTitle: 'График TradingView',
    tf15m: '15м',
    tf1h: '1ч',
    tf4h: '4ч',
    tf1d: '1Д',
    showChart: 'Показать график',
    collapseChart: 'Свернуть',

    exchangesTitle: 'Проверенные криптобиржи',
    exchangesSubtitle:
      'Подставьте реальные комиссии Maker/Taker нужной биржи в расчёт или перейдите к торговле',
    brokersTitle: 'Популярные Форекс-брокеры',
    brokersSubtitle:
      'Надёжные брокеры с поддержкой русского, английского и испанского языков и ECN-счетами',
    sinceYear: 'с',
    applyExchangeFees: 'Комиссии биржи',
    selectedLabel: 'Выбрана',
    accountsLabel: 'Счета',
    ecnFromLabel: 'ECN от',
    goToPlatform: 'Перейти',
    exchangeTaglines: {
      binance:
        'Крупнейшая криптобиржа мира, максимальная ликвидность (Spot и Futures)',
      bybit: 'Удобные USDT-M фьючерсы и спот, стабильный терминал',
      okx: 'Надёжная мировая биржа с Proof of Reserves и низкими комиссиями',
    },
    brokerTaglines: {
      roboforex:
        'Центовые, Pro и ECN-счета, MetaTrader 4/5 и R StocksTrader',
      amarkets: 'Быстрое рыночное исполнение, ECN и Standard счета, MT4/MT5',
      exness:
        'Крупнейший международный брокер, узкие спреды и мгновенный вывод',
    },

    historyTitle: 'История расчётов',
    clearHistory: 'Очистить',
    deleteEntry: 'Удалить запись',
    riskPrefix: 'Риск',
    footerDevelopedBy: 'Разработано',
    footerFor: 'специально для',
    footerDisclaimer:
      'Расчёты носят справочный характер. Перед открытием сделки проверяйте спецификацию контракта и комиссии вашего брокера или биржи.',
  },

  en: {
    docTitle: 'TradeSize — Lot & Position Calculator',
    brandSubtitle: 'Lot & Position Calculator',
    studioBadgePrefix: 'Developed by',
    studioBadgeConnector: 'for',
    themeDark: 'Dark',
    themeLight: 'Light',
    themeToggleAria: 'Toggle color theme',
    installApp: 'Install App',
    installedBadge: 'PWA Ready',
    pwaGuideIos:
      'On iPhone / iPad: tap Share in Safari and select "Add to Home Screen".',
    pwaGuideDesktop:
      'On Android / Desktop: open the browser menu (⋮) and tap "Install TradeSize".',
    closeLabel: 'Close',
    heroTitleStart: 'Position Size ',
    heroTitleAccent: '& Lot Calculator',
    heroSubtitle:
      'Accurate lot sizing with real crypto Maker/Taker exchange fees, Forex ECN commissions, and live TradingView charts',
    marketCrypto: 'Crypto',
    marketForex: 'Forex',

    cryptoParamsTitle: 'Trade Parameters (Crypto)',
    futures: 'Futures',
    spot: 'Spot',
    tradingPair: 'Trading Pair',
    customPair: 'Custom Pair',
    customPairPlaceholder: 'e.g. AVAX/USDT',
    deposit: 'Account Balance',
    riskPerTrade: 'Risk per Trade',
    direction: 'Direction',
    longBuy: 'Long (Buy)',
    shortSell: 'Short (Sell)',
    leverage: 'Leverage',
    spot1x: '(Spot 1x)',
    entryPrice: 'Entry Price',
    stopLoss: 'Stop Loss',
    priceUnit: 'Price',
    takeProfit: 'Take Profit',
    optional: '(opt.)',
    optionalPlaceholder: 'Optional',
    includeExchangeFee: 'Include exchange fees (entry + SL exit)',
    entryOrderLabel: 'Entry',
    exitSlLabel: 'SL Exit (Taker)',
    limitLabel: 'Limit',
    marketLabel: 'Market',
    positionSize: 'Position Size',
    dealVolume: 'Notional Value',
    requiredMargin: 'Required Margin',
    ofDeposit: 'of balance',
    riskAmountWithFee: 'Total Risk (with fees)',
    feeLabel: 'fees',
    distanceLabel: 'Distance',
    liquidationApprox: 'Est. Liquidation',
    maxLevForStop: 'Max Safe Leverage',
    recLeveragePrefix: 'Rec. leverage: up to',
    rrAndTargets: 'Risk / Reward & Take Profit Targets',
    roeOnMargin: 'ROE on margin',
    netWithFeesNote: 'net after fees',
    tpPriceCol: 'TP Price',
    moveCol: 'Move',
    netProfitCol: 'Net Profit',
    copyResult: 'Copy Calculation',
    copied: 'Copied',
    saveToHistory: 'Save to History',
    cryptoWarnings: {
      liquidation_before_sl:
        'Liquidation triggers before Stop Loss! Lower leverage or widen margin.',
      margin_exceeded:
        'Required margin/volume exceeds available balance. Reduce risk or adjust leverage.',
      high_risk:
        'High risk per trade (> 5% of balance). Recommended: 0.5–2%.',
    },

    forexParamsTitle: 'Trade Parameters (Forex)',
    accountBalance: 'Account Balance',
    instrument: 'Instrument',
    accountLeverage: 'Account Leverage',
    ticker: 'Symbol',
    contractSize1Lot: 'Contract (1 lot)',
    pipSize: 'Pip Size',
    slInputMethod: 'Stop Loss Mode',
    inPips: 'In Pips',
    byPrices: 'By Prices',
    slPipsLabel: 'Stop Loss (pips)',
    pipsShort: 'pips',
    currentRate: 'Current Price',
    conversionRate: 'Conversion Rate',
    conversionHint: 'Quote currency to account currency rate',
    ecnCommissionLabel: 'Broker commission per 1.00 lot (round-trip ECN / Raw)',
    perLotSuffix: '/lot',
    recommendedLotSize: 'Recommended Lot Size',
    lotUnit: 'lots',
    miniLabel: 'Mini',
    microLabel: 'Micro',
    unitsLabel: 'Units',
    pipValueLabel: 'Pip Value',
    oneLotShort: '1.00 lot =',
    ofBalance: 'of balance',
    contractLabel: 'Contract',
    levShort: 'leverage',
    rrTargetsForex: 'Risk / Reward & TP Targets',
    pipsCol: 'Pips',
    profitCol: 'Profit',
    forexCategories: {
      majors: 'Majors',
      jpy: 'JPY Pairs',
      crosses: 'Crosses',
      metals: 'Metals',
      indices: 'Indices',
      custom: 'Custom Instrument',
    },
    forexWarnings: {
      high_risk:
        'High risk per trade (> 5% of balance). Recommended: 0.5–2%.',
      margin_exceeded:
        'Required margin exceeds account balance. Lower risk or increase leverage.',
      below_min_lot:
        'Calculated lot is below 0.01 (minimum micro-lot on most brokers).',
    },

    chartTitle: 'TradingView Chart',
    tf15m: '15m',
    tf1h: '1h',
    tf4h: '4h',
    tf1d: '1D',
    showChart: 'Show Chart',
    collapseChart: 'Collapse',

    exchangesTitle: 'Trusted Crypto Exchanges',
    exchangesSubtitle:
      'Apply real Maker/Taker exchange fees directly to your calculation or open the platform',
    brokersTitle: 'Popular Forex Brokers',
    brokersSubtitle:
      'Global brokers supporting English, Spanish, and Russian with ECN & Raw accounts',
    sinceYear: 'est.',
    applyExchangeFees: 'Use Exchange Fees',
    selectedLabel: 'Selected',
    accountsLabel: 'Accounts',
    ecnFromLabel: 'ECN from',
    goToPlatform: 'Visit',
    exchangeTaglines: {
      binance:
        'World’s largest crypto exchange with top liquidity (Spot & Futures)',
      bybit: 'Fast USDT-M futures and spot trading with reliable execution',
      okx: 'Global exchange with Proof of Reserves and low trading fees',
    },
    brokerTaglines: {
      roboforex: 'Cent, Pro & ECN accounts with MetaTrader 4/5 and R StocksTrader',
      amarkets: 'Fast market execution, Standard & ECN accounts, MT4/MT5',
      exness: 'Leading global broker with tight spreads and instant withdrawals',
    },

    historyTitle: 'Calculation History',
    clearHistory: 'Clear',
    deleteEntry: 'Delete entry',
    riskPrefix: 'Risk',
    footerDevelopedBy: 'Developed by',
    footerFor: 'exclusively for',
    footerDisclaimer:
      'Calculations are for informational purposes only. Always verify contract specifications and broker/exchange fees before trading.',
  },

  es: {
    docTitle: 'TradeSize — Calculadora de Lote y Posición',
    brandSubtitle: 'Calculadora de Lote y Posición',
    studioBadgePrefix: 'Desarrollado por',
    studioBadgeConnector: 'para',
    themeDark: 'Oscuro',
    themeLight: 'Claro',
    themeToggleAria: 'Cambiar tema de color',
    installApp: 'Instalar PWA',
    installedBadge: 'PWA activa',
    pwaGuideIos:
      'En iPhone / iPad: pulsa Compartir en Safari y elige "Añadir a la pantalla de inicio".',
    pwaGuideDesktop:
      'En Android / PC: abre el menú del navegador (⋮) y pulsa "Instalar TradeSize".',
    closeLabel: 'Cerrar',
    heroTitleStart: 'Calculadora de ',
    heroTitleAccent: 'tamaño de posición',
    heroSubtitle:
      'Cálculo exacto de lote con comisiones reales Maker/Taker de exchanges cripto, cuentas ECN de Forex y gráfico TradingView',
    marketCrypto: 'Criptomonedas',
    marketForex: 'Forex',

    cryptoParamsTitle: 'Parámetros (Cripto)',
    futures: 'Futuros',
    spot: 'Spot',
    tradingPair: 'Par de trading',
    customPair: 'Par propio',
    customPairPlaceholder: 'Ej. AVAX/USDT',
    deposit: 'Capital',
    riskPerTrade: 'Riesgo por operación',
    direction: 'Dirección',
    longBuy: 'Long (Compra)',
    shortSell: 'Short (Venta)',
    leverage: 'Apalancamiento',
    spot1x: '(Spot 1x)',
    entryPrice: 'Precio de entrada',
    stopLoss: 'Stop Loss',
    priceUnit: 'Precio',
    takeProfit: 'Take Profit',
    optional: '(opc.)',
    optionalPlaceholder: 'Opcional',
    includeExchangeFee: 'Incluir comisiones del exchange (entrada + salida SL)',
    entryOrderLabel: 'Entrada',
    exitSlLabel: 'Salida SL (Taker)',
    limitLabel: 'Límite',
    marketLabel: 'Mercado',
    positionSize: 'Tamaño de posición',
    dealVolume: 'Volumen total',
    requiredMargin: 'Margen requerido',
    ofDeposit: 'del capital',
    riskAmountWithFee: 'Riesgo total (con comisión)',
    feeLabel: 'comisión',
    distanceLabel: 'Distancia',
    liquidationApprox: 'Liquidación est.',
    maxLevForStop: 'Apalancamiento máx.',
    recLeveragePrefix: 'Máx. recomendado:',
    rrAndTargets: 'Riesgo / Beneficio y objetivos TP',
    roeOnMargin: 'ROE sobre margen',
    netWithFeesNote: 'neto tras comisiones',
    tpPriceCol: 'Precio TP',
    moveCol: 'Movimiento',
    netProfitCol: 'Beneficio neto',
    copyResult: 'Copiar cálculo',
    copied: 'Copiado',
    saveToHistory: 'Guardar en historial',
    cryptoWarnings: {
      liquidation_before_sl:
        '¡La liquidación ocurre antes del Stop Loss! Reduce el apalancamiento.',
      margin_exceeded:
        'El margen o volumen requerido supera tu capital disponible.',
      high_risk:
        'Riesgo elevado (> 5% del capital). Se recomienda 0.5–2%.',
    },

    forexParamsTitle: 'Parámetros (Forex)',
    accountBalance: 'Balance de cuenta',
    instrument: 'Instrumento',
    accountLeverage: 'Apalancamiento',
    ticker: 'Símbolo',
    contractSize1Lot: 'Contrato (1 lote)',
    pipSize: 'Tamaño del pip',
    slInputMethod: 'Modo de Stop Loss',
    inPips: 'En pips',
    byPrices: 'Por precios',
    slPipsLabel: 'Stop Loss (pips)',
    pipsShort: 'pips',
    currentRate: 'Precio actual',
    conversionRate: 'Tasa de conversión',
    conversionHint: 'Tasa de la divisa cotizada a la divisa de la cuenta',
    ecnCommissionLabel: 'Comisión del bróker por 1.00 lote (ida y vuelta ECN)',
    perLotSuffix: '/lote',
    recommendedLotSize: 'Tamaño de lote recomendado',
    lotUnit: 'lotes',
    miniLabel: 'Mini',
    microLabel: 'Micro',
    unitsLabel: 'Unidades',
    pipValueLabel: 'Valor de 1 pip',
    oneLotShort: '1.00 lote =',
    ofBalance: 'del balance',
    contractLabel: 'Contrato',
    levShort: 'apalancamiento',
    rrTargetsForex: 'Riesgo / Beneficio y objetivos TP',
    pipsCol: 'Pips',
    profitCol: 'Beneficio',
    forexCategories: {
      majors: 'Pares mayores',
      jpy: 'Pares JPY',
      crosses: 'Cruces',
      metals: 'Metales',
      indices: 'Índices',
      custom: 'Instrumento propio',
    },
    forexWarnings: {
      high_risk:
        'Riesgo elevado (> 5% del balance). Se recomienda 0.5–2%.',
      margin_exceeded:
        'El margen requerido supera el balance. Reduce el riesgo o sube el apalancamiento.',
      below_min_lot:
        'El lote calculado es menor de 0.01 (micro-lote mínimo habitual).',
    },

    chartTitle: 'Gráfico TradingView',
    tf15m: '15m',
    tf1h: '1h',
    tf4h: '4h',
    tf1d: '1D',
    showChart: 'Mostrar gráfico',
    collapseChart: 'Ocultar',

    exchangesTitle: 'Exchanges cripto recomendados',
    exchangesSubtitle:
      'Aplica las comisiones reales Maker/Taker del exchange o accede directamente',
    brokersTitle: 'Brókers Forex populares',
    brokersSubtitle:
      'Brókers globales con soporte en español, inglés y ruso y cuentas ECN',
    sinceYear: 'desde',
    applyExchangeFees: 'Usar comisiones',
    selectedLabel: 'Seleccionado',
    accountsLabel: 'Cuentas',
    ecnFromLabel: 'ECN desde',
    goToPlatform: 'Ir',
    exchangeTaglines: {
      binance:
        'El mayor exchange del mundo con máxima liquidez (Spot y Futuros)',
      bybit: 'Futuros USDT-M y Spot rápidos con terminal estable',
      okx: 'Exchange global con Proof of Reserves y comisiones bajas',
    },
    brokerTaglines: {
      roboforex: 'Cuentas Cent, Pro y ECN con MetaTrader 4/5 y R StocksTrader',
      amarkets: 'Ejecución rápida, cuentas Standard y ECN, MT4/MT5',
      exness: 'Bróker internacional líder con spreads bajos y retiro inmediato',
    },

    historyTitle: 'Historial de cálculos',
    clearHistory: 'Limpiar',
    deleteEntry: 'Eliminar registro',
    riskPrefix: 'Riesgo',
    footerDevelopedBy: 'Desarrollado por',
    footerFor: 'especialmente para',
    footerDisclaimer:
      'Los cálculos son informativos. Verifica siempre las especificaciones del contrato y comisiones de tu bróker o exchange.',
  },
};
