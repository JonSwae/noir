// Noir Technical Analysis Engine
// Math sources: TA-Lib spec, Wilder (1978), Bollinger (1992)
// Lopez-Lira & Tang (2023) composite scoring

export const TA = {
  sma(data, period) {
    const out = [];
    for (let i = period - 1; i < data.length; i++) {
      const slice = data.slice(i - period + 1, i + 1);
      out.push(slice.reduce((a, b) => a + b, 0) / period);
    }
    return out;
  },

  ema(data, period) {
    const k = 2 / (period + 1);
    const out = [data.slice(0, period).reduce((a, b) => a + b, 0) / period];
    for (let i = period; i < data.length; i++) {
      out.push(data[i] * k + out[out.length - 1] * (1 - k));
    }
    return out;
  },

  // Wilder smoothed RSI (correct — not simple average)
  rsi(data, period = 14) {
    const changes = data.slice(1).map((v, i) => v - data[i]);
    let avgGain = changes.slice(0, period).filter(c => c > 0).reduce((a, b) => a + b, 0) / period;
    let avgLoss = Math.abs(changes.slice(0, period).filter(c => c < 0).reduce((a, b) => a + b, 0)) / period;
    const out = [];
    for (let i = period; i < changes.length; i++) {
      const g = changes[i] > 0 ? changes[i] : 0;
      const l = changes[i] < 0 ? Math.abs(changes[i]) : 0;
      avgGain = (avgGain * (period - 1) + g) / period;
      avgLoss = (avgLoss * (period - 1) + l) / period;
      const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
      out.push(100 - 100 / (1 + rs));
    }
    return out;
  },

  macd(data, fast = 12, slow = 26, signal = 9) {
    const emaFast = this.ema(data, fast);
    const emaSlow = this.ema(data, slow);
    const offset = slow - fast;
    const macdLine = emaSlow.map((v, i) => emaFast[i + offset] - v);
    const signalLine = this.ema(macdLine, signal);
    const sigOffset = signal - 1;
    const histogram = signalLine.map((v, i) => macdLine[i + sigOffset] - v);
    return { macdLine: macdLine.slice(sigOffset), signalLine, histogram };
  },

  bollingerBands(data, period = 20, mult = 2) {
    const out = [];
    for (let i = period - 1; i < data.length; i++) {
      const slice = data.slice(i - period + 1, i + 1);
      const mean = slice.reduce((a, b) => a + b, 0) / period;
      const variance = slice.reduce((a, b) => a + (b - mean) ** 2, 0) / period;
      const std = Math.sqrt(variance);
      out.push({ mid: mean, upper: mean + mult * std, lower: mean - mult * std, std });
    }
    return out;
  },

  atr(high, low, close, period = 14) {
    const tr = high.map((h, i) => {
      if (i === 0) return h - low[i];
      return Math.max(h - low[i], Math.abs(h - close[i-1]), Math.abs(low[i] - close[i-1]));
    });
    const out = [tr.slice(0, period).reduce((a, b) => a + b, 0) / period];
    for (let i = period; i < tr.length; i++) {
      out.push((out[out.length-1] * (period-1) + tr[i]) / period);
    }
    return out;
  },

  stochastic(high, low, close, kPeriod = 14, dPeriod = 3) {
    const k = [];
    for (let i = kPeriod - 1; i < close.length; i++) {
      const hh = Math.max(...high.slice(i - kPeriod + 1, i + 1));
      const ll = Math.min(...low.slice(i - kPeriod + 1, i + 1));
      k.push(hh === ll ? 50 : ((close[i] - ll) / (hh - ll)) * 100);
    }
    return { k: k.slice(dPeriod - 1), d: this.sma(k, dPeriod) };
  },

  // GBM Monte Carlo — S(t)=S0*exp((μ-σ²/2)*t + σ*√t*Z)
  monteCarlo(closes, days = 30, sims = 500) {
    const returns = closes.slice(1).map((c, i) => Math.log(c / closes[i]));
    const mu = returns.reduce((a, b) => a + b, 0) / returns.length;
    const variance = returns.reduce((a, b) => a + (b - mu) ** 2, 0) / returns.length;
    const sigma = Math.sqrt(variance);
    const S0 = closes[closes.length - 1];
    const paths = [];
    for (let s = 0; s < sims; s++) {
      const path = [S0];
      for (let d = 0; d < days; d++) {
        const u1 = Math.random(), u2 = Math.random();
        const Z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        path.push(path[path.length-1] * Math.exp((mu - 0.5*variance) + sigma*Z));
      }
      paths.push(path);
    }
    const p = pct => paths.map(p => p[pct]).sort((a,b)=>a-b);
    const bands = (frac) => Array.from({length:days+1},(_,d)=>{
      const vals = paths.map(p=>p[d]).sort((a,b)=>a-b);
      return vals[Math.floor(vals.length*frac)];
    });
    return { p10:bands(0.1), p25:bands(0.25), p50:bands(0.5), p75:bands(0.75), p90:bands(0.9), mu, sigma, S0 };
  },

  pivotPoints(h, l, c) {
    const pp = (h+l+c)/3;
    return { pp, r1:2*pp-l, r2:pp+(h-l), r3:h+2*(pp-l), s1:2*pp-h, s2:pp-(h-l), s3:l-2*(h-pp) };
  },

  fibonacci(high, low) {
    const d = high-low;
    return { r0:high, r236:high-d*0.236, r382:high-d*0.382, r500:high-d*0.5, r618:high-d*0.618, r786:high-d*0.786, r100:low };
  },

  compositeScore(closes, highs, lows, volumes) {
    const n = closes.length;
    if (n < 50) return { score:0, confidence:0, signals:[] };
    const rsiVals = this.rsi(closes,14);
    const rsi = rsiVals[rsiVals.length-1];
    const { histogram } = this.macd(closes);
    const macdHist = histogram[histogram.length-1];
    const macdPrev = histogram[histogram.length-2];
    const bb = this.bollingerBands(closes,20,2);
    const lastBB = bb[bb.length-1];
    const price = closes[n-1];
    const bbPos = (price-lastBB.lower)/(lastBB.upper-lastBB.lower);
    const ema20 = this.ema(closes,20);
    const ema50 = this.ema(closes,50);
    const trendUp = ema20[ema20.length-1] > ema50[ema50.length-1];
    const stoch = this.stochastic(highs,lows,closes);
    const stochK = stoch.k[stoch.k.length-1];
    const atrVals = this.atr(highs,lows,closes);
    const atrPct = (atrVals[atrVals.length-1]/price)*100;
    const volAvg = volumes.slice(-20).reduce((a,b)=>a+b,0)/20;
    const volRatio = volumes[volumes.length-1]/volAvg;
    const momentum = (closes[n-1]-closes[n-6])/closes[n-6]*100;
    const signals = [];
    let score = 0;
    if(rsi<30){score+=0.20;signals.push({name:"RSI",val:rsi.toFixed(1),signal:"OVERSOLD",bull:true})}
    else if(rsi>70){score-=0.20;signals.push({name:"RSI",val:rsi.toFixed(1),signal:"OVERBOUGHT",bull:false})}
    else{score+=(rsi-50)/50*0.10;signals.push({name:"RSI",val:rsi.toFixed(1),signal:"NEUTRAL",bull:rsi>50})}
    if(macdHist>0&&macdPrev<0){score+=0.20;signals.push({name:"MACD",val:macdHist.toFixed(4),signal:"BULL CROSS",bull:true})}
    else if(macdHist<0&&macdPrev>0){score-=0.20;signals.push({name:"MACD",val:macdHist.toFixed(4),signal:"BEAR CROSS",bull:false})}
    else{score+=macdHist>0?0.10:-0.10;signals.push({name:"MACD",val:macdHist.toFixed(4),signal:macdHist>0?"BULLISH":"BEARISH",bull:macdHist>0})}
    if(bbPos<0.1){score+=0.15;signals.push({name:"BB",val:(bbPos*100).toFixed(1)+"%",signal:"LOWER BAND",bull:true})}
    else if(bbPos>0.9){score-=0.15;signals.push({name:"BB",val:(bbPos*100).toFixed(1)+"%",signal:"UPPER BAND",bull:false})}
    else{score+=(bbPos-0.5)*-0.10;signals.push({name:"BB",val:(bbPos*100).toFixed(1)+"%",signal:"MID BAND",bull:bbPos<0.5})}
    if(trendUp){score+=0.20;signals.push({name:"EMA Trend",val:"20>50",signal:"UPTREND",bull:true})}
    else{score-=0.20;signals.push({name:"EMA Trend",val:"20<50",signal:"DOWNTREND",bull:false})}
    if(stochK<20){score+=0.10;signals.push({name:"Stoch",val:stochK.toFixed(1),signal:"OVERSOLD",bull:true})}
    else if(stochK>80){score-=0.10;signals.push({name:"Stoch",val:stochK.toFixed(1),signal:"OVERBOUGHT",bull:false})}
    else{signals.push({name:"Stoch",val:stochK.toFixed(1),signal:"NEUTRAL",bull:stochK<50})}
    if(volRatio>1.5&&momentum>0){score+=0.10;signals.push({name:"Volume",val:volRatio.toFixed(2)+"x",signal:"BULL SURGE",bull:true})}
    else if(volRatio>1.5&&momentum<0){score-=0.10;signals.push({name:"Volume",val:volRatio.toFixed(2)+"x",signal:"BEAR SURGE",bull:false})}
    else{signals.push({name:"Volume",val:volRatio.toFixed(2)+"x",signal:"NORMAL",bull:false})}
    score+=Math.max(-0.05,Math.min(0.05,momentum/100));
    signals.push({name:"Momentum",val:momentum.toFixed(2)+"%",signal:momentum>0?"POSITIVE":"NEGATIVE",bull:momentum>0});
    const confidence = Math.max(20,Math.min(90,80-atrPct*5));
    return { score:Math.max(-1,Math.min(1,score)), confidence:confidence.toFixed(0), signals, rsi, macdHist, bbPos, trendUp, stochK, atrPct, momentum, bb:lastBB, price };
  }
};
