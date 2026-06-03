import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const yahooProxy = {
  target: "https://query1.finance.yahoo.com",
  changeOrigin: true,
  secure: true,
  rewrite: (path) => path.replace(/^\/yahoo-finance/, "")
};

const coinGeckoProxy = {
  target: "https://api.coingecko.com",
  changeOrigin: true,
  secure: true,
  rewrite: (path) => path.replace(/^\/coingecko/, "")
};

const dexScreenerProxy = {
  target: "https://api.dexscreener.com",
  changeOrigin: true,
  secure: true,
  rewrite: (path) => path.replace(/^\/dexscreener/, "")
};

const geckoTerminalProxy = {
  target: "https://api.geckoterminal.com",
  changeOrigin: true,
  secure: true,
  rewrite: (path) => path.replace(/^\/geckoterminal/, "")
};

const proxy = {
  "/yahoo-finance": yahooProxy,
  "/coingecko": coinGeckoProxy,
  "/dexscreener": dexScreenerProxy,
  "/geckoterminal": geckoTerminalProxy
};

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    proxy
  },
  preview: {
    proxy
  }
});
