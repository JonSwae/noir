const ALLOWED_HOSTS = new Set([
  "query1.finance.yahoo.com",
  "api.coingecko.com",
  "api.dexscreener.com",
  "api.geckoterminal.com"
]);

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  const target = Array.isArray(req.query.url) ? req.query.url[0] : req.query.url;
  if (!target) {
    sendJson(res, 400, { error: "Missing url parameter" });
    return;
  }

  let upstreamUrl;
  try {
    upstreamUrl = new URL(target);
  } catch {
    sendJson(res, 400, { error: "Invalid url parameter" });
    return;
  }

  if (upstreamUrl.protocol !== "https:" || !ALLOWED_HOSTS.has(upstreamUrl.hostname)) {
    sendJson(res, 400, { error: "Unsupported market data source" });
    return;
  }

  try {
    const upstream = await fetch(upstreamUrl.href, {
      headers: {
        Accept: "application/json",
        "User-Agent": "NoirMarketProxy/1.0"
      }
    });
    const text = await upstream.text();

    res.statusCode = upstream.status;
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=120");
    res.end(text);
  } catch (error) {
    sendJson(res, 502, {
      error: "Market data fetch failed",
      detail: error instanceof Error ? error.message : String(error)
    });
  }
};
