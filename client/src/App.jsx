import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LIVE_PRESETS, TIMEFRAME_GROUPS, loadChartData } from "./liveData";
import { TA } from "./ta";

const THEMES = {
  light: {
    mode: "light",
    bg: "#f6f8fb",
    bg2: "#edf3f2",
    panel: "rgba(255,255,255,0.86)",
    panelSolid: "#ffffff",
    raised: "#fffaf0",
    tile: "#fbfcfd",
    ink: "#12100d",
    text: "#1c1914",
    muted: "#6e6658",
    subtle: "#9b8f7a",
    line: "#dfd2b8",
    line2: "#b9995a",
    gold: "#b8893a",
    copper: "#a34f2f",
    emerald: "#0a766f",
    blue: "#315f8f",
    violet: "#6f4bb8",
    red: "#a7344d",
    green: "#067a55",
    chartBg: "#fffdf7",
    chartGrid: "#eadfca",
    chartText: "#766b5d",
    shadow: "0 18px 48px rgba(50,42,30,0.12)",
    softShadow: "0 10px 28px rgba(50,42,30,0.08)",
    primary: "linear-gradient(135deg,#12100d 0%,#6f4b22 48%,#0a766f 100%)",
    primaryText: "#fffdf7"
  },
  dark: {
    mode: "dark",
    bg: "#07090d",
    bg2: "#0d1117",
    panel: "rgba(17,18,20,0.86)",
    panelSolid: "#121316",
    raised: "#1a1710",
    tile: "#15171c",
    ink: "#050505",
    text: "#f9f1df",
    muted: "#b9ae98",
    subtle: "#817866",
    line: "#3a3428",
    line2: "#d4ae62",
    gold: "#e2b85f",
    copper: "#e08a55",
    emerald: "#41d7c3",
    blue: "#8bbcff",
    violet: "#b79cff",
    red: "#ff6b87",
    green: "#6ee7a8",
    chartBg: "#0c0d10",
    chartGrid: "#2f2a20",
    chartText: "#b9ae98",
    shadow: "0 22px 60px rgba(0,0,0,0.34)",
    softShadow: "0 10px 30px rgba(0,0,0,0.26)",
    primary: "linear-gradient(135deg,#f4cf78 0%,#41d7c3 58%,#c79cff 100%)",
    primaryText: "#07090d"
  }
};

const TABS = ["chart", "indicators", "projection", "analysis", "levels"];

function useCanvasWidth(max = 840) {
  const ref = useRef(null);
  const [width, setWidth] = useState(max);

  useEffect(() => {
    if (!ref.current) return undefined;
    const update = () => {
      const next = Math.floor(ref.current?.clientWidth || max);
      setWidth(Math.max(300, Math.min(max, next)));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [max]);

  return [ref, width];
}

function fmt(v, dp) {
  if (v === undefined || v === null || Number.isNaN(v)) return "-";
  return v.toFixed(dp ?? (v > 100 ? 0 : v > 1 ? 2 : 4));
}

function fmtMoney(v) {
  if (v === undefined || v === null || Number.isNaN(Number(v))) return "-";
  const value = Number(v);
  if (Math.abs(value) >= 1_000_000_000) return "$" + (value / 1_000_000_000).toFixed(2) + "B";
  if (Math.abs(value) >= 1_000_000) return "$" + (value / 1_000_000).toFixed(2) + "M";
  if (Math.abs(value) >= 1_000) return "$" + (value / 1_000).toFixed(2) + "K";
  return "$" + fmt(value, value > 100 ? 2 : value > 1 ? 4 : 8);
}

function fmtPercent(v) {
  if (v === undefined || v === null || Number.isNaN(Number(v))) return "-";
  const value = Number(v);
  return (value > 0 ? "+" : "") + value.toFixed(2) + "%";
}

function fmtNumber(v) {
  if (v === undefined || v === null || Number.isNaN(Number(v))) return "-";
  const value = Number(v);
  if (Math.abs(value) >= 1_000_000_000) return (value / 1_000_000_000).toFixed(2) + "B";
  if (Math.abs(value) >= 1_000_000) return (value / 1_000_000).toFixed(2) + "M";
  if (Math.abs(value) >= 1_000) return (value / 1_000).toFixed(2) + "K";
  return fmt(value, value > 100 ? 0 : value > 1 ? 2 : 4);
}

function fmtTime(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(value));
}

function describeScore(score) {
  if (score > 0.5) return "strongly bullish";
  if (score > 0.2) return "bullish";
  if (score > -0.2) return "neutral";
  if (score > -0.5) return "bearish";
  return "strongly bearish";
}

function buildSimpleAnalysis(asset, score, projection, pivots, fibs, candles, source) {
  const end = projection.p50[projection.p50.length - 1];
  const p10 = projection.p10[projection.p10.length - 1];
  const p90 = projection.p90[projection.p90.length - 1];
  const medianMove = ((end - projection.S0) / projection.S0) * 100;
  const riskMove = ((p10 - projection.S0) / projection.S0) * 100;
  const rewardMove = ((p90 - projection.S0) / projection.S0) * 100;
  const currentPrice = source.currentPrice ?? score.price;
  const bias = describeScore(score.score);
  const scorePct = (score.score * 100).toFixed(0);
  const trendText = score.trendUp
    ? "the recent average price is above the slower average, so buyers have had more control lately"
    : "the recent average price is below the slower average, so sellers have had more control lately";
  const rsiText = score.rsi > 70
    ? "RSI is high, so the move up may be stretched"
    : score.rsi < 30
      ? "RSI is low, so the move down may be stretched"
      : "RSI is in the middle zone, so price is not extremely stretched right now";

  return [
    `${asset} is trading at ${fmtMoney(currentPrice)} from ${source.sourceName}. The chart score is ${scorePct} out of 100, which is ${bias}. In plain words: the chart is ${score.score >= 0 ? "leaning up" : "leaning down"}, but this is still only a read of the current chart, not a guarantee.`,
    `Trend: ${trendText}. RSI is ${score.rsi.toFixed(1)}. ${rsiText}. The latest candle closed at ${fmtMoney(projection.S0)} on ${fmtTime(source.lastCandleAt)}.`,
    `Levels to watch: support is near ${fmtMoney(pivots.s1)}. If price falls there, buyers may try to defend it. Resistance is near ${fmtMoney(pivots.r1)}. If price rises there, sellers may push back.`,
    `Projection: the model looks ${candles} candles ahead. The middle estimate ends near ${fmtMoney(end)} (${medianMove >= 0 ? "+" : ""}${medianMove.toFixed(1)}%). A weaker path is near ${fmtMoney(p10)} (${riskMove.toFixed(1)}%). A stronger path is near ${fmtMoney(p90)} (${rewardMove >= 0 ? "+" : ""}${rewardMove.toFixed(1)}%). Use this as a range of possibilities, not a prediction.`
  ].join("\n\n");
}

function themeStyle(theme) {
  return {
    "--bg": theme.bg,
    "--bg2": theme.bg2,
    "--panel": theme.panel,
    "--panel-solid": theme.panelSolid,
    "--raised": theme.raised,
    "--tile": theme.tile,
    "--ink": theme.ink,
    "--text": theme.text,
    "--muted": theme.muted,
    "--subtle": theme.subtle,
    "--line": theme.line,
    "--line-2": theme.line2,
    "--gold": theme.gold,
    "--copper": theme.copper,
    "--emerald": theme.emerald,
    "--blue": theme.blue,
    "--violet": theme.violet,
    "--red": theme.red,
    "--green": theme.green,
    "--shadow": theme.shadow,
    "--soft-shadow": theme.softShadow,
    "--primary": theme.primary,
    "--primary-text": theme.primaryText
  };
}

function Logo() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="62" height="62" rx="8" className="brand-mark-frame" />
      <path d="M18 46V18l28 28V18" className="brand-mark-n" />
      <path d="M16 49h32" className="brand-mark-line" />
      <path d="M47 16l5-5" className="brand-mark-spark" />
    </svg>
  );
}

function ModeToggle({ mode, setMode }) {
  return (
    <div className="mode-toggle" aria-label="Color mode">
      {["light", "dark"].map((item) => (
        <button
          key={item}
          onClick={() => setMode(item)}
          aria-pressed={mode === item}
          className="mode-button"
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function TimeframeSelector({ timeframe, onSelect }) {
  return (
    <label className="timeframe-row" aria-label="Chart timeframe selector">
      <span>Timeframe</span>
      <select className="timeframe-select" value={timeframe} onChange={(event) => onSelect(event.target.value)}>
        {TIMEFRAME_GROUPS.map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.options.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function EmptyState() {
  return (
    <section className="empty-state" aria-label="No chart selected">
      <div className="empty-copy">
        <p className="eyebrow">Awaiting chart</p>
        <h2>Noir turns a live chart into a clean read.</h2>
      </div>
      <svg className="empty-chart" viewBox="0 0 640 240" fill="none" aria-hidden="true">
        <path d="M22 190H618" className="empty-axis" />
        <path d="M54 166C89 156 111 119 145 125C178 131 186 172 224 162C258 153 270 94 314 102C351 109 356 146 395 139C440 132 447 73 492 76C532 78 548 129 588 116" className="empty-line empty-line-one" />
        <path d="M54 194C116 186 141 161 196 171C255 182 281 152 325 154C384 157 416 189 470 172C508 161 538 143 588 147" className="empty-line empty-line-two" />
        {[
          [88, 141, 28, 42],
          [154, 119, 28, 59],
          [222, 146, 28, 36],
          [314, 89, 28, 73],
          [394, 122, 28, 45],
          [492, 64, 28, 74],
          [586, 106, 28, 45]
        ].map(([x, y, w, h], i) => (
          <g key={i}>
            <path d={`M${x + w / 2} ${y - 12}V${y + h + 12}`} className="empty-wick" />
            <rect x={x} y={y} width={w} height={h} rx="4" className={i % 2 ? "empty-candle down" : "empty-candle up"} />
          </g>
        ))}
      </svg>
    </section>
  );
}

function ChartCanvas({ ohlcv, projection, indicators, theme, width = 840, height = 360 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !ohlcv.length) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(dpr, dpr);

    const pad = { l: 62, r: 24, t: 24, b: 34 };
    const W = width - pad.l - pad.r;
    const H = height - pad.t - pad.b;
    const prices = [...ohlcv.map((d) => d.high), ...ohlcv.map((d) => d.low)];
    if (projection) prices.push(...projection.p75, ...projection.p50, ...projection.p25);
    const minP = Math.min(...prices) * 0.995;
    const maxP = Math.max(...prices) * 1.005;
    const range = maxP - minP || Math.abs(maxP || 1) * 0.01;
    const total = ohlcv.length + (projection ? projection.p50.length - 1 : 0);
    const xS = (i) => pad.l + (i / Math.max(1, total - 1)) * W;
    const yS = (p) => pad.t + H - ((p - minP) / range) * H;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, theme.chartBg);
    grad.addColorStop(1, theme.mode === "light" ? "#f6fbff" : "#0b1014");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = theme.chartGrid;
    ctx.lineWidth = 0.7;
    for (let i = 0; i <= 5; i++) {
      const y = pad.t + (H / 5) * i;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(pad.l + W, y);
      ctx.stroke();
      const p = maxP - (range / 5) * i;
      ctx.fillStyle = theme.chartText;
      ctx.font = "10px ui-monospace, SFMono-Regular, Consolas, monospace";
      ctx.textAlign = "right";
      ctx.fillText(p.toFixed(p > 100 ? 0 : p > 1 ? 2 : 4), pad.l - 7, y + 3);
    }

    if (indicators?.bb?.length) {
      const off = ohlcv.length - indicators.bb.length;
      ctx.fillStyle = theme.mode === "light" ? "rgba(49,95,143,0.08)" : "rgba(139,188,255,0.08)";
      ctx.beginPath();
      indicators.bb.forEach((b, i) => {
        const x = xS(i + off);
        if (i === 0) ctx.moveTo(x, yS(b.upper));
        else ctx.lineTo(x, yS(b.upper));
      });
      [...indicators.bb].reverse().forEach((b, i) => {
        ctx.lineTo(xS(indicators.bb.length - 1 - i + off), yS(b.lower));
      });
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = theme.blue;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      indicators.bb.forEach((b, i) => {
        const x = xS(i + off);
        if (i === 0) ctx.moveTo(x, yS(b.mid));
        else ctx.lineTo(x, yS(b.mid));
      });
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ["ema20", "ema50"].forEach((k, ki) => {
      if (!indicators?.[k]?.length) return;
      const off = ohlcv.length - indicators[k].length;
      ctx.strokeStyle = ki === 0 ? theme.emerald : theme.gold;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      indicators[k].forEach((v, i) => {
        const x = xS(i + off);
        if (i === 0) ctx.moveTo(x, yS(v));
        else ctx.lineTo(x, yS(v));
      });
      ctx.stroke();
    });

    if (projection) {
      const hL = ohlcv.length;
      const pL = projection.p50.length;
      const projectionStroke = theme.mode === "light" ? theme.blue : theme.gold;
      const projectionOuter = theme.mode === "light" ? "rgba(49,95,143,0.45)" : "rgba(226,184,95,0.36)";
      ctx.fillStyle = theme.mode === "light" ? "rgba(49,95,143,0.10)" : "rgba(226,184,95,0.10)";
      ctx.beginPath();
      projection.p75.forEach((v, i) => {
        const x = xS(hL - 1 + i);
        if (i === 0) ctx.moveTo(x, yS(v));
        else ctx.lineTo(x, yS(v));
      });
      [...projection.p25].reverse().forEach((v, i) => {
        ctx.lineTo(xS(hL - 1 + (pL - 1 - i)), yS(v));
      });
      ctx.closePath();
      ctx.fill();

      const drawProjectionLine = (values, color, widthValue, dash = []) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = widthValue;
        ctx.setLineDash(dash);
        ctx.beginPath();
        values.forEach((v, i) => {
          const x = xS(hL - 1 + i);
          if (i === 0) ctx.moveTo(x, yS(v));
          else ctx.lineTo(x, yS(v));
        });
        ctx.stroke();
        ctx.setLineDash([]);
      };

      drawProjectionLine(projection.p90, projectionOuter, 0.9, [2, 5]);
      drawProjectionLine(projection.p10, projectionOuter, 0.9, [2, 5]);
      ctx.strokeStyle = projectionStroke;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 4]);
      ctx.beginPath();
      projection.p50.forEach((v, i) => {
        const x = xS(hL - 1 + i);
        if (i === 0) ctx.moveTo(x, yS(v));
        else ctx.lineTo(x, yS(v));
      });
      ctx.stroke();
      ctx.setLineDash([]);

      const xD = xS(hL - 1);
      ctx.strokeStyle = theme.line2;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(xD, pad.t);
      ctx.lineTo(xD, pad.t + H);
      ctx.stroke();
      ctx.fillStyle = projectionStroke;
      ctx.font = "700 10px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("PROJECTION", xD + 6, pad.t + 14);
    }

    const cW = Math.max(2, Math.min(8, (W / ohlcv.length) * 0.72));
    ohlcv.forEach((d, i) => {
      const x = xS(i);
      const bull = d.close >= d.open;
      ctx.strokeStyle = bull ? theme.green : theme.red;
      ctx.fillStyle = bull ? theme.green : theme.red;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, yS(d.high));
      ctx.lineTo(x, yS(d.low));
      ctx.stroke();
      const yO = yS(d.open);
      const yC = yS(d.close);
      ctx.globalAlpha = 0.88;
      ctx.fillRect(x - cW / 2, Math.min(yO, yC), cW, Math.max(1, Math.abs(yC - yO)));
      ctx.globalAlpha = 1;
    });

    if (projection) {
      const hL = ohlcv.length;
      const projectionStroke = theme.mode === "light" ? "#174f86" : theme.gold;
      const projectionOuter = theme.mode === "light" ? "rgba(23,79,134,0.62)" : "rgba(226,184,95,0.48)";
      const xD = xS(hL - 1);
      const drawProjectionLine = (values, color, widthValue, dash = []) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = widthValue;
        ctx.setLineDash(dash);
        ctx.beginPath();
        values.forEach((v, i) => {
          const x = xS(hL - 1 + i);
          if (i === 0) ctx.moveTo(x, yS(v));
          else ctx.lineTo(x, yS(v));
        });
        ctx.stroke();
        ctx.setLineDash([]);
      };

      ctx.strokeStyle = projectionStroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(xD, pad.t);
      ctx.lineTo(xD, pad.t + H);
      ctx.stroke();
      drawProjectionLine(projection.p90, projectionOuter, 1.15, [3, 5]);
      drawProjectionLine(projection.p10, projectionOuter, 1.15, [3, 5]);
      drawProjectionLine(projection.p75, projectionOuter, 1.35, [7, 5]);
      drawProjectionLine(projection.p25, projectionOuter, 1.35, [7, 5]);

      ctx.save();
      ctx.shadowColor = theme.mode === "light" ? "rgba(23,79,134,0.26)" : "rgba(226,184,95,0.25)";
      ctx.shadowBlur = 7;
      drawProjectionLine(projection.p50, projectionStroke, 2.8, []);
      ctx.restore();

      const endX = xS(hL - 1 + projection.p50.length - 1);
      const endY = yS(projection.p50[projection.p50.length - 1]);
      ctx.fillStyle = projectionStroke;
      ctx.beginPath();
      ctx.arc(endX, endY, 4, 0, Math.PI * 2);
      ctx.fill();

      const label = "PROJECTION";
      const labelX = Math.min(width - 92, xD + 8);
      const labelY = pad.t + 16;
      ctx.font = "800 10px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = theme.mode === "light" ? "rgba(255,255,255,0.88)" : "rgba(12,13,16,0.82)";
      ctx.fillRect(labelX - 5, labelY - 12, 82, 18);
      ctx.strokeStyle = projectionStroke;
      ctx.strokeRect(labelX - 5, labelY - 12, 82, 18);
      ctx.fillStyle = projectionStroke;
      ctx.fillText(label, labelX, labelY + 1);
    }

    const labels = [
      ["EMA20", theme.emerald, 4],
      ["EMA50", theme.gold, 55],
      ["BB(20,2)", theme.blue, 106]
    ];
    ctx.font = "11px Inter, system-ui, sans-serif";
    ctx.textAlign = "left";
    labels.forEach(([label, color, x]) => {
      ctx.fillStyle = color;
      ctx.fillText(label, pad.l + x, pad.t + 13);
    });
  }, [ohlcv, projection, indicators, theme, width, height]);

  return <canvas ref={ref} className="chart-canvas" style={{ maxWidth: width }} />;
}

function SubChart({ data, theme, color, label = "", yMin = null, yMax = null, width = 840, height = 82, zones = [] }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !data?.length) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(dpr, dpr);

    const pad = { l: 62, r: 24, t: 10, b: 18 };
    const W = width - pad.l - pad.r;
    const H = height - pad.t - pad.b;
    const mn = yMin ?? Math.min(...data);
    const mx = yMax ?? Math.max(...data);
    const range = mx - mn || 1;
    const yS = (v) => pad.t + H - ((v - mn) / range) * H;
    const xS = (i) => pad.l + (i / Math.max(1, data.length - 1)) * W;

    ctx.fillStyle = theme.chartBg;
    ctx.fillRect(0, 0, width, height);
    zones.forEach((z) => {
      ctx.fillStyle = z.color;
      ctx.fillRect(pad.l, yS(z.to), W, yS(z.from) - yS(z.to));
    });

    ctx.strokeStyle = theme.chartGrid;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t + H / 2);
    ctx.lineTo(pad.l + W, pad.t + H / 2);
    ctx.stroke();

    ctx.font = "9px ui-monospace, SFMono-Regular, Consolas, monospace";
    ctx.fillStyle = theme.chartText;
    ctx.textAlign = "right";
    ctx.fillText(label, pad.l - 7, pad.t + 12);
    if (yMin !== null) {
      ctx.fillText(yMax, pad.l - 7, pad.t + 4);
      ctx.fillText(yMin, pad.l - 7, pad.t + H);
    }

    ctx.strokeStyle = color || theme.violet;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    data.forEach((v, i) => {
      if (i === 0) ctx.moveTo(xS(i), yS(v));
      else ctx.lineTo(xS(i), yS(v));
    });
    ctx.stroke();
  }, [data, theme, color, label, yMin, yMax, width, height, zones]);

  return <canvas ref={ref} className="chart-canvas mini" style={{ maxWidth: width }} />;
}

function HistChart({ data, theme, width = 840, height = 82 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !data?.length) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(dpr, dpr);

    const pad = { l: 62, r: 24, t: 10, b: 18 };
    const W = width - pad.l - pad.r;
    const H = height - pad.t - pad.b;
    const max = Math.max(...data.map(Math.abs), 0.0001);
    const xS = (i) => pad.l + (i / Math.max(1, data.length - 1)) * W;
    const yMid = pad.t + H / 2;

    ctx.fillStyle = theme.chartBg;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = theme.chartGrid;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(pad.l, yMid);
    ctx.lineTo(pad.l + W, yMid);
    ctx.stroke();

    ctx.font = "9px ui-monospace, SFMono-Regular, Consolas, monospace";
    ctx.fillStyle = theme.chartText;
    ctx.textAlign = "right";
    ctx.fillText("MACD", pad.l - 7, yMid + 3);

    const bw = Math.max(1, (W / data.length) * 0.72);
    data.forEach((v, i) => {
      const x = xS(i);
      const bh = (Math.abs(v) / max) * (H / 2);
      ctx.fillStyle = v >= 0 ? theme.green : theme.red;
      ctx.globalAlpha = 0.72;
      ctx.fillRect(x - bw / 2, v >= 0 ? yMid - bh : yMid, bw, bh);
      ctx.globalAlpha = 1;
    });
  }, [data, theme, width, height]);

  return <canvas ref={ref} className="chart-canvas mini" style={{ maxWidth: width }} />;
}

function ChartStack({ ohlcv, projection, result, theme }) {
  const [wrapRef, width] = useCanvasWidth(840);
  const visibleCount = projection ? 180 : 260;
  const visibleOhlcv = ohlcv.length > visibleCount
    ? ohlcv.slice(-visibleCount).map((row, index) => ({ ...row, i: index }))
    : ohlcv;
  const sliceSeries = (series) => series?.length ? series.slice(-visibleOhlcv.length) : series;
  const visibleResult = {
    ...result,
    bb: sliceSeries(result.bb),
    ema20: sliceSeries(result.ema20),
    ema50: sliceSeries(result.ema50),
    histogram: sliceSeries(result.histogram),
    rsiVals: sliceSeries(result.rsiVals)
  };

  return (
    <div ref={wrapRef} className="chart-stack">
      <ChartCanvas ohlcv={visibleOhlcv} projection={projection} indicators={{ bb: visibleResult.bb, ema20: visibleResult.ema20, ema50: visibleResult.ema50 }} theme={theme} width={width} />
      <HistChart data={visibleResult.histogram} theme={theme} width={width} />
      <SubChart
        data={visibleResult.rsiVals}
        theme={theme}
        color={theme.violet}
        label="RSI14"
        yMin={0}
        yMax={100}
        width={width}
        height={78}
        zones={[
          { from: 70, to: 100, color: theme.mode === "light" ? "rgba(167,52,77,0.07)" : "rgba(255,107,135,0.09)" },
          { from: 0, to: 30, color: theme.mode === "light" ? "rgba(6,122,85,0.07)" : "rgba(110,231,168,0.08)" }
        ]}
      />
      <div className="legend-row">
        <span style={{ color: theme.emerald }}>EMA20</span>
        <span style={{ color: theme.gold }}>EMA50</span>
        <span style={{ color: theme.blue }}>BB(20,2)</span>
        <span style={{ color: theme.mode === "light" ? theme.blue : theme.gold }}>GBM median</span>
      </div>
    </div>
  );
}

function MetricGrid({ metrics }) {
  if (!metrics?.length) return null;

  return (
    <div className="metric-grid">
      {metrics.map((metric) => {
        const isPercent = metric.kind === "percent";
        const value = isPercent ? fmtPercent(metric.value) : metric.kind === "number" ? fmtNumber(metric.value) : fmtMoney(metric.value);
        const tone = isPercent && Number(metric.value) !== 0 ? Number(metric.value) > 0 ? "positive" : "negative" : "";
        return (
          <div key={metric.label} className="metric-card">
            <p>{metric.label}</p>
            <strong className={tone}>{value}</strong>
          </div>
        );
      })}
    </div>
  );
}

function ScoreMeter({ score }) {
  const pct = ((score + 1) / 2) * 100;
  const label = score > 0.5 ? "STRONG BUY" : score > 0.2 ? "BUY" : score > -0.2 ? "NEUTRAL" : score > -0.5 ? "SELL" : "STRONG SELL";
  const tone = score > 0.2 ? "positive" : score < -0.2 ? "negative" : "neutral";

  return (
    <div className="score-meter">
      <div className="score-labels">
        <span>BEARISH</span>
        <strong className={tone}>{label}</strong>
        <span>BULLISH</span>
      </div>
      <div className="score-track">
        <div className="score-pin" style={{ left: pct + "%" }} />
      </div>
      <p>Composite score: {(score * 100).toFixed(0)}%</p>
    </div>
  );
}

function LoadingPanel() {
  return (
    <section className="state-panel">
      <div className="loader-line" />
      <p>Reading live candles</p>
      <span>RSI / MACD / Bollinger / EMA / Stoch / ATR</span>
    </section>
  );
}

function ErrorPanel({ error }) {
  return (
    <section className="error-panel">
      <p>Could not read that chart</p>
      <span>{error}</span>
    </section>
  );
}

export default function App() {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem("noir-mode") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const theme = THEMES[mode] || THEMES.light;
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [ohlcv, setOhlcv] = useState([]);
  const [projection, setProjection] = useState(null);
  const [tab, setTab] = useState("chart");
  const [analysisText, setAnalysisText] = useState("");
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [projDays, setProjDays] = useState(30);
  const [timeframe, setTimeframe] = useState("auto");
  const [preset, setPreset] = useState(null);
  const [error, setError] = useState("");

  const vars = useMemo(() => themeStyle(theme), [theme]);

  useEffect(() => {
    document.body.style.background = theme.bg;
    document.body.style.color = theme.text;
    try {
      localStorage.setItem("noir-mode", mode);
    } catch {
      // Local storage can be blocked in private browser contexts.
    }
  }, [mode, theme]);

  const analyze = useCallback(async (inputUrl, selectedPreset, days = projDays, selectedTimeframe = timeframe) => {
    setLoading(true);
    setResult(null);
    setProjection(null);
    setAnalysisText("");
    setAnalysisLoading(false);
    setError("");

    try {
      const source = await loadChartData(selectedPreset?.input || inputUrl, selectedTimeframe);
      setPreset(selectedPreset || null);

      const data = source.ohlcv;
      const closes = data.map((d) => d.close);
      const highs = data.map((d) => d.high);
      const lows = data.map((d) => d.low);
      const volumes = data.map((d) => d.volume);
      const ema20 = TA.ema(closes, 20);
      const ema50 = TA.ema(closes, 50);
      const bb = TA.bollingerBands(closes, 20, 2);
      const rsiVals = TA.rsi(closes, 14);
      const { histogram } = TA.macd(closes);
      const score = TA.compositeScore(closes, highs, lows, volumes);
      score.price = source.currentPrice ?? score.price;
      const proj = TA.monteCarlo(closes, days, 500);
      const last = data[data.length - 1];
      const pivots = TA.pivotPoints(last.high, last.low, last.close);
      const fibs = TA.fibonacci(Math.max(...highs.slice(-50)), Math.min(...lows.slice(-50)));
      const nextResult = { score, ema20, ema50, bb, rsiVals, histogram, pivots, fibs, asset: source.asset, source };

      setOhlcv(data);
      setProjection(proj);
      setResult(nextResult);
      setAnalysisLoading(true);
      setAnalysisText(buildSimpleAnalysis(source.asset, score, proj, pivots, fibs, days, source));
      setAnalysisLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [projDays, timeframe]);

  const runFromInput = () => {
    if (!url.trim()) return;
    analyze(url, null, projDays, timeframe);
  };

  const chooseTimeframe = (nextTimeframe) => {
    setTimeframe(nextTimeframe);
    const currentInput = (preset?.input || url).trim();
    if (result && currentInput) {
      analyze(url, preset, projDays, nextTimeframe);
    }
  };

  return (
    <div className="noir-shell" data-mode={mode} style={vars}>
      <div className="noir-frame">
        <header className="topbar">
          <div className="brand-lockup">
            <Logo />
            <div>
              <div className="brand-title">Noir</div>
              <div className="brand-subtitle">Market intelligence suite</div>
            </div>
          </div>
          <ModeToggle mode={mode} setMode={setMode} />
        </header>

        <section className="command-panel">
          <div className="command-main">
            <p className="eyebrow">Live chart reader</p>
            <h1>Paste a chart. Get the read.</h1>
            <div className="input-row">
              <input
                placeholder="TradingView URL, AAPL, BINANCE:BTCUSDT, BTC/USD"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runFromInput()}
              />
              <button className="primary-button" onClick={runFromInput} disabled={loading || !url.trim()}>
                {loading ? "Reading" : "Analyze"}
              </button>
            </div>
            <div className="preset-row">
              {LIVE_PRESETS.map((p) => (
                <button
                  key={p.name}
                  className={preset?.name === p.name ? "preset active" : "preset"}
                  onClick={() => {
                    setUrl(p.input);
                    analyze(p.input, p, projDays, timeframe);
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

        </section>

        {loading && <LoadingPanel />}
        {error && !loading && <ErrorPanel error={error} />}
        {!result && !loading && !error && <EmptyState />}

        {result && !loading && (
          <>
            <section className="summary-grid">
              <article className="summary-card instrument-card">
                <p className="eyebrow">Instrument</p>
                <h2>{result.asset}</h2>
                <span>{result.source.sourceName} / {result.source.intervalLabel}</span>
                <small>Updated: {fmtTime(result.source.fetchedAt)} / Last candle: {fmtTime(result.source.lastCandleAt)}</small>
              </article>
              <article className="summary-card price-card">
                <p className="eyebrow">Live price</p>
                <strong>{fmtMoney(result.source.currentPrice)}</strong>
                <span>Last close: {fmtMoney(projection?.S0)} / Confidence: {result.score.confidence}%</span>
                <ScoreMeter score={result.score.score} />
              </article>
            </section>

            <MetricGrid metrics={result.source.metrics} />

            <nav className="tabs" aria-label="Analysis views">
              {TABS.map((t) => (
                <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </nav>

            {tab === "chart" && (
              <section className="chart-panel">
                <div className="chart-toolbar">
                  <div>
                    <p className="eyebrow">Chart timeframe</p>
                    <strong>{result.source.intervalLabel}</strong>
                  </div>
                  <TimeframeSelector timeframe={timeframe} onSelect={chooseTimeframe} />
                </div>
                <ChartStack ohlcv={ohlcv} projection={projection} result={result} theme={theme} />
              </section>
            )}

            {tab === "indicators" && (
              <section className="indicator-grid">
                {result.score.signals.map((s, i) => (
                  <article key={`${s.name}-${i}`} className={s.bull ? "signal-card bullish" : "signal-card bearish"}>
                    <div>
                      <span>{s.name}</span>
                      <code>{s.val}</code>
                    </div>
                    <strong>{s.signal}</strong>
                  </article>
                ))}
                <article className="signal-card wide">
                  <div>
                    <span>ATR Volatility</span>
                    <code>{result.score.atrPct?.toFixed(2)}%</code>
                  </div>
                  <strong>{result.score.atrPct < 2 ? "Low volatility" : result.score.atrPct < 5 ? "Medium volatility" : "High volatility"}</strong>
                </article>
              </section>
            )}

            {tab === "projection" && projection && (
              <section className="projection-panel">
                <div className="projection-head">
                  <div>
                    <p className="eyebrow">Monte Carlo GBM</p>
                    <h2>{projDays} candles ahead</h2>
                  </div>
                  <div className="horizon-row">
                    {[7, 14, 30, 60].map((d) => (
                      <button
                        key={d}
                        className={projDays === d ? "active" : ""}
                        onClick={() => {
                          setProjDays(d);
                          analyze(url, preset, d, timeframe);
                        }}
                      >
                        {d}c
                      </button>
                    ))}
                  </div>
                </div>
                <p className="projection-meta">mu={(projection.mu * 100).toFixed(3)}%/candle / sigma={(projection.sigma * 100).toFixed(2)}%/candle / 500 simulations</p>
                <div className="projection-grid">
                  {[
                    { l: "Bull P90", v: projection.p90[projection.p90.length - 1], c: "green" },
                    { l: "P75", v: projection.p75[projection.p75.length - 1], c: "emerald" },
                    { l: "Median", v: projection.p50[projection.p50.length - 1], c: "gold" },
                    { l: "P25", v: projection.p25[projection.p25.length - 1], c: "copper" },
                    { l: "Bear P10", v: projection.p10[projection.p10.length - 1], c: "red" }
                  ].map((m) => (
                    <article key={m.l} className={`projection-card ${m.c}`}>
                      <span>{m.l}</span>
                      <strong>${fmt(m.v)}</strong>
                      <small>{(((m.v - projection.S0) / projection.S0) * 100).toFixed(1)}%</small>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {tab === "analysis" && (
              <section className="analysis-panel">
                <p className="eyebrow">Explain It Like I Am 5</p>
                {analysisLoading && <p>Writing simple explanation...</p>}
                {analysisText && <div>{analysisText}</div>}
              </section>
            )}

            {tab === "levels" && result.pivots && (
              <section className="levels-grid">
                <article className="levels-panel">
                  <h2>Pivot Points</h2>
                  {[
                    { l: "R3", v: result.pivots.r3, c: "red" },
                    { l: "R2", v: result.pivots.r2, c: "copper" },
                    { l: "R1", v: result.pivots.r1, c: "gold" },
                    { l: "PP", v: result.pivots.pp, c: "text" },
                    { l: "S1", v: result.pivots.s1, c: "emerald" },
                    { l: "S2", v: result.pivots.s2, c: "green" },
                    { l: "S3", v: result.pivots.s3, c: "green" }
                  ].map((l) => (
                    <div key={l.l} className={`level-row ${l.c}`}>
                      <span>{l.l}</span>
                      <strong>${fmt(l.v)}</strong>
                    </div>
                  ))}
                </article>
                <article className="levels-panel">
                  <h2>Fibonacci</h2>
                  {[
                    { l: "0% Swing High", v: result.fibs.r0 },
                    { l: "23.6%", v: result.fibs.r236 },
                    { l: "38.2%", v: result.fibs.r382 },
                    { l: "50.0%", v: result.fibs.r500 },
                    { l: "61.8% Golden", v: result.fibs.r618 },
                    { l: "78.6%", v: result.fibs.r786 },
                    { l: "100% Swing Low", v: result.fibs.r100 }
                  ].map((l) => (
                    <div key={l.l} className="level-row violet">
                      <span>{l.l}</span>
                      <strong>${fmt(l.v)}</strong>
                    </div>
                  ))}
                </article>
              </section>
            )}
          </>
        )}

        <footer className="noir-footer">
          <span>Noir v1.0 / TA math spec / GBM Monte Carlo</span>
          <span>Not financial advice.</span>
        </footer>
      </div>
    </div>
  );
}
