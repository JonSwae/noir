const COIN_IDS = {
  btc: "bitcoin",
  bitcoin: "bitcoin",
  "btc/usd": "bitcoin",
  eth: "ethereum",
  ethereum: "ethereum",
  "eth/usd": "ethereum",
  sol: "solana",
  solana: "solana",
  "sol/usd": "solana",
  bnb: "binancecoin",
  binancecoin: "binancecoin",
  "bnb/usd": "binancecoin",
  doge: "dogecoin",
  dogecoin: "dogecoin",
  "doge/usd": "dogecoin"
};

const NETWORKS = {
  ethereum: "eth",
  eth: "eth",
  bsc: "bsc",
  "binance-smart-chain": "bsc",
  polygon: "polygon_pos",
  polygon_pos: "polygon_pos",
  "polygon-pos": "polygon_pos",
  arbitrum: "arbitrum",
  optimism: "optimism",
  base: "base",
  avalanche: "avax",
  avax: "avax",
  solana: "solana",
  blast: "blast",
  linea: "linea",
  scroll: "scroll",
  fantom: "ftm",
  ftm: "ftm",
  celo: "celo",
  cronos: "cro",
  cro: "cro",
  mantle: "mantle",
  zksync: "zksync"
};

const INTERVALS = {
  "1m": { key: "1m", timeframe: "minute", aggregate: 1, label: "1-minute candles" },
  "5m": { key: "5m", timeframe: "minute", aggregate: 5, label: "5-minute candles" },
  "15m": { key: "15m", timeframe: "minute", aggregate: 15, label: "15-minute candles" },
  "1h": { key: "1h", timeframe: "hour", aggregate: 1, label: "1-hour candles" },
  "4h": { key: "4h", timeframe: "hour", aggregate: 4, label: "4-hour candles" },
  "1d": { key: "1d", timeframe: "day", aggregate: 1, label: "1-day candles" },
  "7d": { key: "7d", timeframe: "hour", aggregate: 1, limit: 180, label: "7-day range (1-hour candles)" },
  "1month": { key: "1month", timeframe: "hour", aggregate: 4, limit: 200, label: "1-month range (4-hour candles)" },
  "6months": { key: "6months", timeframe: "day", aggregate: 1, limit: 200, label: "6-month range (1-day candles)" },
  "12m": { key: "12m", timeframe: "day", aggregate: 1, limit: 365, label: "12-month range (1-day candles)" }
};

export const TIMEFRAME_GROUPS = [
  {
    label: "Automatic",
    options: [{ key: "auto", label: "Auto", detail: "Use pasted chart interval" }]
  },
  {
    label: "Candle Size",
    options: [
      { key: "1m", label: "1m", detail: "1-minute candles" },
      { key: "5m", label: "5m", detail: "5-minute candles" },
      { key: "15m", label: "15m", detail: "15-minute candles" },
      { key: "1h", label: "1h", detail: "1-hour candles" },
      { key: "4h", label: "4h", detail: "4-hour candles" },
      { key: "1d", label: "1d", detail: "1-day candles" }
    ]
  },
  {
    label: "Lookback Range",
    options: [
      { key: "7d", label: "7d", detail: "7-day range" },
      { key: "1month", label: "1 month", detail: "1-month range" },
      { key: "6months", label: "6 months", detail: "6-month range" },
      { key: "12m", label: "12m", detail: "12-month range" }
    ]
  }
];

export const TIMEFRAME_OPTIONS = TIMEFRAME_GROUPS.flatMap((group) => group.options);

const YAHOO_INTERVALS = {
  "1m": { interval: "1m", range: "7d", maxCandles: 720, label: "1-minute candles" },
  "5m": { interval: "5m", range: "60d", maxCandles: 900, label: "5-minute candles" },
  "15m": { interval: "15m", range: "60d", maxCandles: 900, label: "15-minute candles" },
  "1h": { interval: "60m", range: "1y", maxCandles: 900, label: "1-hour candles" },
  "4h": { interval: "60m", range: "1y", aggregate: 4, maxCandles: 900, label: "4-hour candles" },
  "1d": { interval: "1d", range: "1y", label: "1-day candles" },
  "7d": { interval: "15m", range: "7d", maxCandles: 900, label: "7-day range (15-minute candles)" },
  "1month": { interval: "60m", range: "1mo", maxCandles: 900, label: "1-month range (1-hour candles)" },
  "6months": { interval: "1d", range: "6mo", label: "6-month range (1-day candles)" },
  "12m": { interval: "1d", range: "1y", label: "12-month range (1-day candles)" }
};

const CRYPTO_BASES = ["BTC", "ETH", "SOL", "BNB", "DOGE", "XRP", "ADA", "AVAX", "LINK", "MATIC", "DOT", "LTC", "BCH", "TRX", "TON", "SHIB", "PEPE"];
const CRYPTO_QUOTES = ["USDT", "USDC", "BUSD", "USD", "BTC", "ETH"];
const FOREX_CODES = ["AUD", "CAD", "CHF", "EUR", "GBP", "JPY", "NZD", "USD"];
const CONTINUOUS_FUTURES = {
  "ES1!": "ES=F",
  "MES1!": "MES=F",
  "NQ1!": "NQ=F",
  "MNQ1!": "MNQ=F",
  "YM1!": "YM=F",
  "RTY1!": "RTY=F",
  "GC1!": "GC=F",
  "SI1!": "SI=F",
  "CL1!": "CL=F",
  "NG1!": "NG=F",
  "ZB1!": "ZB=F",
  "ZN1!": "ZN=F"
};

const COIN_YAHOO_SYMBOLS = {
  bitcoin: "BTC-USD",
  ethereum: "ETH-USD",
  solana: "SOL-USD",
  binancecoin: "BNB-USD",
  dogecoin: "DOGE-USD"
};

export const LIVE_PRESETS = [
  { name: "BTC/USD", input: "BTC-USD" },
  { name: "ETH/USD", input: "ETH-USD" },
  { name: "SOL/USD", input: "SOL-USD" },
  { name: "BNB/USD", input: "BNB-USD" },
  { name: "DOGE/USD", input: "DOGE-USD" }
];

function asUrl(input) {
  try {
    return new URL(input);
  } catch {
    try {
      return new URL("https://" + input);
    } catch {
      return null;
    }
  }
}

function normalizeInput(input) {
  return input.trim().toLowerCase().replace(/^demo:\s*/, "").replace(/usdt$/, "usd");
}

function normalizeInterval(raw) {
  const rawText = String(raw || "").trim().toLowerCase();
  const tvNumber = rawText.replace(/[^0-9]/g, "");
  if (rawText === "d" || rawText === "1d" || rawText === "day") return INTERVALS["1d"];
  if (rawText === "w" || rawText === "1w" || rawText === "week" || rawText === "7d" || rawText === "7day" || rawText === "7days") return INTERVALS["7d"];
  if (rawText === "1mo" || rawText === "1month" || rawText === "month") return INTERVALS["1month"];
  if (rawText === "6mo" || rawText === "6m" || rawText === "6months") return INTERVALS["6months"];
  if (rawText === "12mo" || rawText === "12m" || rawText === "12months" || rawText === "1y" || rawText === "1year") return INTERVALS["12m"];
  if (rawText === "m" || rawText === "1" || rawText === "1m") return INTERVALS["1m"];
  if (tvNumber === "5") return INTERVALS["5m"];
  if (tvNumber === "15") return INTERVALS["15m"];
  if (tvNumber === "60") return INTERVALS["1h"];
  if (tvNumber === "240") return INTERVALS["4h"];
  const cleaned = rawText.replace(/[^0-9mhd]/g, "");
  if (INTERVALS[cleaned]) return INTERVALS[cleaned];
  if (cleaned === "m1") return INTERVALS["1m"];
  if (cleaned === "m5") return INTERVALS["5m"];
  if (cleaned === "m15") return INTERVALS["15m"];
  if (cleaned === "h1") return INTERVALS["1h"];
  if (cleaned === "h4") return INTERVALS["4h"];
  if (cleaned === "d1") return INTERVALS["1d"];
  if (cleaned === "d7") return INTERVALS["7d"];
  return INTERVALS["1h"];
}

function intervalOverride(raw) {
  const value = String(raw || "").trim().toLowerCase();
  if (!value || value === "auto") return null;
  return normalizeInterval(value);
}

function parseDexScreenerUrl(url) {
  if (!url?.hostname.includes("dexscreener.com")) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length < 2) return null;
  return {
    chainId: parts[0],
    pairAddress: parts[1],
    interval: normalizeInterval(url.searchParams.get("interval") || url.searchParams.get("timeframe"))
  };
}

function parseGeckoTerminalUrl(url) {
  if (!url?.hostname.includes("geckoterminal.com")) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  const poolIndex = parts.indexOf("pools");
  if (poolIndex <= 0 || !parts[poolIndex + 1]) return null;
  return {
    network: parts[poolIndex - 1],
    poolAddress: parts[poolIndex + 1],
    interval: normalizeInterval(url.searchParams.get("interval") || url.searchParams.get("timeframe"))
  };
}

function parseCoinGeckoUrl(url) {
  if (!url?.hostname.includes("coingecko.com")) return null;
  const parts = url.pathname.split("/").filter(Boolean);
  const coinIndex = parts.indexOf("coins");
  return coinIndex >= 0 ? parts[coinIndex + 1] : null;
}

function decodePart(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function tradingViewPathSymbol(url) {
  const parts = url.pathname.split("/").filter(Boolean).map(decodePart);
  const symbolIndex = parts.indexOf("symbols");
  if (symbolIndex < 0 || !parts[symbolIndex + 1]) return null;

  const slug = parts[symbolIndex + 1].replace(/\/+$/, "");
  const pieces = slug.split("-");
  if (pieces.length > 1 && pieces[0].length <= 12) {
    return `${pieces[0]}:${pieces.slice(1).join("-")}`;
  }
  return slug;
}

function parseTradingViewUrl(url) {
  if (!url?.hostname.includes("tradingview.com")) return null;
  const symbolRaw =
    url.searchParams.get("symbol") ||
    url.searchParams.get("tvwidgetsymbol") ||
    tradingViewPathSymbol(url);
  if (!symbolRaw) return null;

  const rawInterval = url.searchParams.get("interval") || url.searchParams.get("timeframe");
  return {
    symbolRaw,
    interval: rawInterval ? normalizeInterval(rawInterval) : INTERVALS["1d"],
    sourceUrl: url.href
  };
}

function compactSymbol(raw) {
  return decodePart(String(raw || ""))
    .trim()
    .replace(/^symbol=/i, "")
    .replace(/\s+/g, "")
    .toUpperCase();
}

function cryptoYahooSymbol(symbol) {
  const normalized = symbol.replace(/[._-]/g, "");
  for (const quote of CRYPTO_QUOTES) {
    if (normalized.endsWith(quote) && normalized.length > quote.length) {
      const base = normalized.slice(0, -quote.length);
      if (CRYPTO_BASES.includes(base)) return `${base}-${quote === "USDT" || quote === "USDC" || quote === "BUSD" ? "USD" : quote}`;
    }
  }
  return null;
}

function forexYahooSymbol(symbol) {
  const normalized = symbol.replace(/[^A-Z]/g, "");
  if (normalized.length !== 6) return null;
  const base = normalized.slice(0, 3);
  const quote = normalized.slice(3);
  if (FOREX_CODES.includes(base) && FOREX_CODES.includes(quote)) return `${base}${quote}=X`;
  return null;
}

function tradingViewToYahooSymbol(raw) {
  let symbol = compactSymbol(raw);
  if (!symbol) return "";

  if (symbol.includes(":")) {
    symbol = symbol.split(":").slice(1).join(":");
  }

  symbol = symbol
    .replace(/USDTPERP$/, "USDT")
    .replace(/USDCPERP$/, "USDC")
    .replace(/PERP$/, "")
    .replace(/\.P$/, "")
    .replace(/\.D$/, "");

  if (CONTINUOUS_FUTURES[symbol]) return CONTINUOUS_FUTURES[symbol];
  if (/^[A-Z]{1,4}1!$/.test(symbol)) {
    const root = symbol.replace("1!", "");
    return `${root}=F`;
  }

  const slashPair = symbol.match(/^([A-Z0-9.]+)[/-]([A-Z]{3,5})$/);
  if (slashPair) {
    const [, base, quote] = slashPair;
    if (CRYPTO_BASES.includes(base) && CRYPTO_QUOTES.includes(quote)) {
      return `${base}-${quote === "USDT" || quote === "USDC" || quote === "BUSD" ? "USD" : quote}`;
    }
    if (FOREX_CODES.includes(base) && FOREX_CODES.includes(quote)) return `${base}${quote}=X`;
  }

  return cryptoYahooSymbol(symbol) || forexYahooSymbol(symbol) || symbol.replace(".", "-");
}

function looksLikeTradingViewSymbol(input) {
  const cleaned = String(input || "").trim();
  if (!cleaned || cleaned.length > 32 || /^https?:\/\//i.test(cleaned)) return false;
  return /^[a-z0-9:._=!/-]+$/i.test(cleaned);
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(toBrowserFetchUrl(url), {
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

function toBrowserFetchUrl(url) {
  if (typeof window === "undefined") return url;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }

  const proxyHosts = new Set([
    "query1.finance.yahoo.com",
    "api.coingecko.com",
    "api.dexscreener.com",
    "api.geckoterminal.com"
  ]);
  const localHost = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);

  if (localHost && parsed.hostname === "query1.finance.yahoo.com") {
    return `/yahoo-finance${parsed.pathname}${parsed.search}`;
  }
  if (localHost && parsed.hostname === "api.coingecko.com") {
    return `/coingecko${parsed.pathname}${parsed.search}`;
  }
  if (localHost && parsed.hostname === "api.dexscreener.com") {
    return `/dexscreener${parsed.pathname}${parsed.search}`;
  }
  if (localHost && parsed.hostname === "api.geckoterminal.com") {
    return `/geckoterminal${parsed.pathname}${parsed.search}`;
  }

  if (proxyHosts.has(parsed.hostname)) {
    return `/api/market-proxy?url=${encodeURIComponent(parsed.href)}`;
  }

  return url;
}

function nearestVolume(volumes, timestamp) {
  if (!volumes?.length) return 0;
  let best = volumes[0];
  let bestDistance = Math.abs(volumes[0][0] - timestamp);
  for (const item of volumes) {
    const distance = Math.abs(item[0] - timestamp);
    if (distance < bestDistance) {
      best = item;
      bestDistance = distance;
    }
  }
  return Number(best[1] || 0);
}

function toCoinOhlcv(ohlcRows, volumeRows) {
  return ohlcRows.map(([timestamp, open, high, low, close], index) => ({
    timestamp,
    date: new Date(timestamp),
    open: Number(open),
    high: Number(high),
    low: Number(low),
    close: Number(close),
    volume: nearestVolume(volumeRows, timestamp),
    i: index
  }));
}

function toDexOhlcv(rows) {
  return [...rows].reverse().map(([timestamp, open, high, low, close, volume], index) => ({
    timestamp: Number(timestamp) * 1000,
    date: new Date(Number(timestamp) * 1000),
    open: Number(open),
    high: Number(high),
    low: Number(low),
    close: Number(close),
    volume: Number(volume || 0),
    i: index
  }));
}

function toYahooOhlcv(result) {
  const quote = result?.indicators?.quote?.[0] || {};
  const timestamps = result?.timestamp || [];

  return timestamps
    .map((seconds, index) => {
      const open = Number(quote.open?.[index]);
      const high = Number(quote.high?.[index]);
      const low = Number(quote.low?.[index]);
      const close = Number(quote.close?.[index]);
      const volume = Number(quote.volume?.[index] || 0);
      return {
        timestamp: Number(seconds) * 1000,
        date: new Date(Number(seconds) * 1000),
        open,
        high,
        low,
        close,
        volume,
        i: index
      };
    })
    .filter((row) => [row.open, row.high, row.low, row.close].every((value) => Number.isFinite(value) && value > 0) && row.high >= row.low)
    .map((row, index) => ({ ...row, i: index }));
}

function aggregateOhlcv(rows, size) {
  if (!size || size <= 1) return rows;

  const aggregated = [];
  for (let i = 0; i < rows.length; i += size) {
    const group = rows.slice(i, i + size);
    if (!group.length) continue;
    const last = group[group.length - 1];
    aggregated.push({
      timestamp: last.timestamp,
      date: last.date,
      open: group[0].open,
      high: Math.max(...group.map((row) => row.high)),
      low: Math.min(...group.map((row) => row.low)),
      close: last.close,
      volume: group.reduce((sum, row) => sum + Number(row.volume || 0), 0),
      i: aggregated.length
    });
  }
  return aggregated;
}

function takeRecentOhlcv(rows, limit) {
  if (!limit || rows.length <= limit) return rows;
  return rows.slice(-limit).map((row, index) => ({ ...row, i: index }));
}

function sourceError(input) {
  return `I can only read exact live candles from no-key sources: CoinGecko coin URLs/symbols, DexScreener pair URLs, GeckoTerminal pool URLs, TradingView symbols/URLs through Yahoo Finance candles, or a token/pool address searchable on DexScreener. This input was not recognized: ${input}`;
}

function marketMetrics(market) {
  return [
    { label: "Market cap", value: market?.market_cap },
    { label: "24h volume", value: market?.total_volume },
    { label: "24h high", value: market?.high_24h },
    { label: "24h low", value: market?.low_24h },
    { label: "1h change", value: market?.price_change_percentage_1h_in_currency, kind: "percent" },
    { label: "24h change", value: market?.price_change_percentage_24h_in_currency, kind: "percent" },
    { label: "7d change", value: market?.price_change_percentage_7d_in_currency, kind: "percent" },
    { label: "30d change", value: market?.price_change_percentage_30d_in_currency, kind: "percent" }
  ].filter((item) => item.value !== undefined && item.value !== null);
}

function dexMetrics(pair) {
  return [
    { label: "24h volume", value: pair?.volume?.h24 },
    { label: "Liquidity", value: pair?.liquidity?.usd },
    { label: "Market cap", value: pair?.marketCap },
    { label: "FDV", value: pair?.fdv },
    { label: "5m change", value: pair?.priceChange?.m5, kind: "percent" },
    { label: "1h change", value: pair?.priceChange?.h1, kind: "percent" },
    { label: "6h change", value: pair?.priceChange?.h6, kind: "percent" },
    { label: "24h change", value: pair?.priceChange?.h24, kind: "percent" }
  ].filter((item) => item.value !== undefined && item.value !== null);
}

function yahooMetrics(meta, ohlcv) {
  const last = ohlcv[ohlcv.length - 1];
  const previous = ohlcv[ohlcv.length - 2];
  const periodHigh = Math.max(...ohlcv.map((row) => row.high));
  const periodLow = Math.min(...ohlcv.map((row) => row.low));
  const changePct = previous ? ((last.close - previous.close) / previous.close) * 100 : null;

  return [
    { label: "Period high", value: periodHigh },
    { label: "Period low", value: periodLow },
    { label: "Previous close", value: meta?.chartPreviousClose || previous?.close },
    { label: "Latest volume", value: last.volume, kind: "number" },
    { label: "Last candle change", value: changePct, kind: "percent" }
  ].filter((item) => item.value !== undefined && item.value !== null && Number.isFinite(Number(item.value)));
}

async function loadCoinGecko(coinId) {
  const encodedId = encodeURIComponent(coinId);
  const [ohlc, marketRows, chart] = await Promise.all([
    fetchJson(`https://api.coingecko.com/api/v3/coins/${encodedId}/ohlc?vs_currency=usd&days=365`),
    fetchJson(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${encodedId}&price_change_percentage=1h,24h,7d,30d`),
    fetchJson(`https://api.coingecko.com/api/v3/coins/${encodedId}/market_chart?vs_currency=usd&days=365&interval=daily`)
  ]);

  const market = marketRows?.[0];
  const ohlcv = toCoinOhlcv(ohlc, chart.total_volumes);
  if (ohlcv.length < 50) {
    throw new Error(`CoinGecko returned only ${ohlcv.length} candles for ${coinId}; that is not enough for honest indicators.`);
  }

  return {
    asset: market ? `${market.name} (${market.symbol.toUpperCase()}/USD)` : `${coinId}/USD`,
    symbol: market?.symbol?.toUpperCase() || coinId.toUpperCase(),
    currentPrice: Number(market?.current_price || ohlcv[ohlcv.length - 1].close),
    sourceName: "CoinGecko",
    sourceUrl: `https://www.coingecko.com/en/coins/${coinId}`,
    intervalLabel: "365-day OHLC feed",
    fetchedAt: market?.last_updated ? new Date(market.last_updated) : new Date(),
    lastCandleAt: ohlcv[ohlcv.length - 1].date,
    ohlcv,
    metrics: marketMetrics(market),
    notes: ["Current price comes from CoinGecko markets. Candles come from CoinGecko OHLC."]
  };
}

async function loadDexScreener(chainId, pairAddress, interval = INTERVALS["1h"]) {
  const pairJson = await fetchJson(`https://api.dexscreener.com/latest/dex/pairs/${encodeURIComponent(chainId)}/${encodeURIComponent(pairAddress)}`);
  const pair = pairJson.pair || pairJson.pairs?.[0];
  if (!pair) throw new Error("DexScreener did not return a pair for that chart URL.");

  const network = NETWORKS[pair.chainId] || NETWORKS[chainId] || chainId;
  const ohlcvJson = await fetchJson(`https://api.geckoterminal.com/api/v2/networks/${encodeURIComponent(network)}/pools/${encodeURIComponent(pair.pairAddress)}/ohlcv/${interval.timeframe}?aggregate=${interval.aggregate}&limit=${interval.limit || 200}&currency=usd`);
  const rows = ohlcvJson?.data?.attributes?.ohlcv_list || [];
  const ohlcv = toDexOhlcv(rows);
  if (ohlcv.length < 50) {
    throw new Error(`GeckoTerminal returned only ${ohlcv.length} candles for this DexScreener pair; that is not enough for honest indicators.`);
  }

  const base = pair.baseToken?.symbol || "BASE";
  const quote = pair.quoteToken?.symbol || "QUOTE";
  return {
    asset: `${base}/${quote}`,
    symbol: base,
    currentPrice: Number(pair.priceUsd || ohlcv[ohlcv.length - 1].close),
    sourceName: "DexScreener + GeckoTerminal",
    sourceUrl: pair.url,
    intervalLabel: interval.label,
    fetchedAt: new Date(),
    lastCandleAt: ohlcv[ohlcv.length - 1].date,
    ohlcv,
    metrics: dexMetrics(pair),
    notes: ["Current pair figures come from DexScreener. Candles come from GeckoTerminal for the same pool."]
  };
}

async function loadGeckoTerminal(network, poolAddress, interval = INTERVALS["1h"]) {
  const mappedNetwork = NETWORKS[network] || network;
  const ohlcvJson = await fetchJson(`https://api.geckoterminal.com/api/v2/networks/${encodeURIComponent(mappedNetwork)}/pools/${encodeURIComponent(poolAddress)}/ohlcv/${interval.timeframe}?aggregate=${interval.aggregate}&limit=${interval.limit || 200}&currency=usd`);
  const rows = ohlcvJson?.data?.attributes?.ohlcv_list || [];
  const ohlcv = toDexOhlcv(rows);
  if (ohlcv.length < 50) {
    throw new Error(`GeckoTerminal returned only ${ohlcv.length} candles for this pool; that is not enough for honest indicators.`);
  }
  const meta = ohlcvJson?.meta;
  const base = meta?.base?.symbol || "POOL";
  const quote = meta?.quote?.symbol || "USD";

  return {
    asset: `${base}/${quote}`,
    symbol: base,
    currentPrice: ohlcv[ohlcv.length - 1].close,
    sourceName: "GeckoTerminal",
    sourceUrl: `https://www.geckoterminal.com/${network}/pools/${poolAddress}`,
    intervalLabel: interval.label,
    fetchedAt: new Date(),
    lastCandleAt: ohlcv[ohlcv.length - 1].date,
    ohlcv,
    metrics: [{ label: "Latest volume", value: ohlcv[ohlcv.length - 1].volume }],
    notes: ["Candles come from GeckoTerminal's no-key pool OHLCV endpoint."]
  };
}

async function loadTradingView(symbolRaw, interval = INTERVALS["1d"], sourceUrl = null) {
  const yahooSymbol = tradingViewToYahooSymbol(symbolRaw);
  if (!yahooSymbol) throw new Error(sourceError(symbolRaw));

  const yahooInterval = YAHOO_INTERVALS[interval.key] || YAHOO_INTERVALS["1d"];
  const chartJson = await fetchJson(
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahooSymbol)}?range=${yahooInterval.range}&interval=${yahooInterval.interval}&includePrePost=false&events=div%2Csplits`
  );

  const chart = chartJson?.chart;
  if (chart?.error) {
    throw new Error(`Yahoo Finance did not return no-key candles for TradingView symbol ${symbolRaw} (${yahooSymbol}): ${chart.error.description || chart.error.message || "unknown error"}`);
  }

  const result = chart?.result?.[0];
  const meta = result?.meta || {};
  const rawOhlcv = toYahooOhlcv(result);
  const ohlcv = takeRecentOhlcv(aggregateOhlcv(rawOhlcv, yahooInterval.aggregate), yahooInterval.maxCandles);

  if (ohlcv.length < 50) {
    throw new Error(`Yahoo Finance returned only ${ohlcv.length} candles for TradingView symbol ${symbolRaw} (${yahooSymbol}); that is not enough for honest indicators.`);
  }

  const currentPrice = Number(meta.regularMarketPrice || meta.previousClose || ohlcv[ohlcv.length - 1].close);
  const displaySymbol = meta.symbol || yahooSymbol;

  return {
    asset: `${displaySymbol}${meta.longName ? ` - ${meta.longName}` : ""}`,
    symbol: displaySymbol,
    currentPrice,
    sourceName: "TradingView symbol via Yahoo Finance",
    sourceUrl: sourceUrl || `https://www.tradingview.com/chart/?symbol=${encodeURIComponent(symbolRaw)}`,
    intervalLabel: yahooInterval.label,
    fetchedAt: meta.regularMarketTime ? new Date(Number(meta.regularMarketTime) * 1000) : new Date(),
    lastCandleAt: ohlcv[ohlcv.length - 1].date,
    ohlcv,
    metrics: yahooMetrics(meta, ohlcv),
    notes: [
      "TradingView is used to read the pasted symbol and interval.",
      "Candles and current figures come from Yahoo Finance's public no-key chart endpoint."
    ]
  };
}

async function searchDexScreener(input, interval = INTERVALS["1h"]) {
  const search = await fetchJson(`https://api.dexscreener.com/latest/dex/search?q=${encodeURIComponent(input)}`);
  const pair = search.pairs?.[0];
  if (!pair) throw new Error(sourceError(input));
  return loadDexScreener(pair.chainId, pair.pairAddress, interval);
}

export async function loadChartData(input, timeframe = "auto") {
  const trimmed = input.trim();
  if (!trimmed) throw new Error("Paste a chart URL, symbol, token address, or pool address first.");
  const selectedInterval = intervalOverride(timeframe);

  const url = asUrl(trimmed);
  const dex = parseDexScreenerUrl(url);
  if (dex) return loadDexScreener(dex.chainId, dex.pairAddress, selectedInterval || dex.interval);

  const geckoPool = parseGeckoTerminalUrl(url);
  if (geckoPool) return loadGeckoTerminal(geckoPool.network, geckoPool.poolAddress, selectedInterval || geckoPool.interval);

  const tradingView = parseTradingViewUrl(url);
  if (tradingView) return loadTradingView(tradingView.symbolRaw, selectedInterval || tradingView.interval, tradingView.sourceUrl);

  const coinFromUrl = parseCoinGeckoUrl(url);
  if (coinFromUrl) {
    const intradaySymbol = COIN_YAHOO_SYMBOLS[coinFromUrl];
    if (selectedInterval && selectedInterval.key !== "1d" && intradaySymbol) {
      return loadTradingView(intradaySymbol, selectedInterval, url.href);
    }
    try {
      return await loadCoinGecko(coinFromUrl);
    } catch (error) {
      if (intradaySymbol) {
        return loadTradingView(intradaySymbol, selectedInterval || INTERVALS["1d"], url.href);
      }
      throw error;
    }
  }

  const normalized = normalizeInput(trimmed);
  const coinId = COIN_IDS[normalized] || COIN_IDS[normalized.replace(/[^a-z/]/g, "")];
  if (coinId) {
    const intradaySymbol = COIN_YAHOO_SYMBOLS[coinId];
    if (intradaySymbol) {
      return loadTradingView(intradaySymbol, selectedInterval || INTERVALS["1d"]);
    }
    return loadCoinGecko(coinId);
  }

  if (/^(0x[a-f0-9]{40}|[1-9A-HJ-NP-Za-km-z]{32,44})$/i.test(trimmed)) {
    return searchDexScreener(trimmed, selectedInterval || INTERVALS["1h"]);
  }

  if (looksLikeTradingViewSymbol(trimmed)) {
    return loadTradingView(trimmed, selectedInterval || INTERVALS["1d"]);
  }

  throw new Error(sourceError(trimmed));
}
