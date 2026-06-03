# Noir

No-key live chart reader and price projection engine.

## Setup

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5175

No API keys are required. The app runs in your browser and fetches real public chart data from supported no-key sources.

## Static Browser Build

```sh
npm run build
```

Then open `client/dist/index.html` directly in your browser.

## Features

- Paste TradingView chart URLs/symbols, CoinGecko coin URLs, DexScreener pair URLs, GeckoTerminal pool URLs, common symbols like `AAPL` or `BTC/USD`, or searchable token/pool addresses
- Full TA suite: RSI, MACD, Bollinger Bands, EMA, Stoch, ATR, Pivots, Fibonacci
- 500-sim Monte Carlo GBM projection based on the fetched chart candles
- Simple "explain it like I am 5" chart explanation using the live figures
- Interactive candlestick chart with indicator overlays
- Luxury light mode with a dark mode toggle

## Notes

- CoinGecko provides listed-coin current figures and OHLC candles.
- DexScreener provides exact current pair figures; GeckoTerminal provides OHLCV candles for the same pool.
- TradingView URLs are supported by reading the pasted TradingView symbol/timeframe and fetching matching public no-key Yahoo Finance candles. Private TradingView layouts, drawings, and account-only indicators are not accessible without a connected account/API, so the app is honest about the source it uses.
- Use `RUN_APP.bat` or `npm run dev` for TradingView/Yahoo symbols so the local no-key proxy is available at the same localhost app URL.
