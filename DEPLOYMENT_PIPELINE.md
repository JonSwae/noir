# Noir Deployment Pipeline

Goal: make Noir usable by other people from a public URL while keeping the core chart/math logic off the shipped browser bundle.

## Current Local App

- App: React + Vite
- Local URL: http://127.0.0.1:5175/
- No API keys required for local use
- Data sources: CoinGecko, DexScreener, GeckoTerminal, and TradingView-style symbols through Yahoo Finance public candles

## Deployment Reality Check

A static browser app sends its JavaScript to every visitor. That means any analysis code inside `client/src` can be inspected in DevTools. To keep the math private, the deployment version should move chart analysis, indicators, and projection logic into a backend/serverless endpoint. The browser should only send the chart request and render the returned explanation/results.

## Proposed Path

1. Keep the current local app stable and backed up before each major update.
2. Move data reading plus TA/projection math into `/api/analyze`.
3. Keep all no-key data providers on the server side to avoid browser CORS and leaking internals.
4. Add small caching and rate limits so public users cannot spam external chart endpoints.
5. Deploy a preview build first and test: TradingView URL, symbol input, crypto presets, timeframe selector, light/dark mode, and ELI5 explanation.
6. Promote the verified preview to production.

## Vercel Notes

Vite apps can be deployed as static frontend builds, and Vercel can auto-create preview deployments from Git branches. For the private math goal, Noir should deploy as a frontend plus serverless API route instead of a fully static-only app.

Expected production settings after backend split:

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `client/dist`
- Runtime endpoint: `/api/analyze`
- Secrets: none required unless we later add premium data providers

## Before Public Launch

- Add backend API route for analysis
- Remove direct TA/projection math from the client bundle
- Add request validation for URLs/symbols/timeframes
- Add clear errors for unsupported chart sources
- Add smoke tests for major source types
- Add deployment preview checklist
