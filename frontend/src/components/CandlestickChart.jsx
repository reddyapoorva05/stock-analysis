import React, { useState } from 'react';
import Plot from 'react-plotly.js';

const CandlestickChart = ({ data, symbol }) => {
  const [showMA20, setShowMA20] = useState(true);
  const [showMA50, setShowMA50] = useState(true);
  const [showMA100, setShowMA100] = useState(false);

  if (!data || data.length === 0) return null;

  const dates = data.map((d) => d.Date_Str);
  const open = data.map((d) => d.Open);
  const high = data.map((d) => d.High);
  const low = data.map((d) => d.Low);
  const close = data.map((d) => d.Close);
  const volume = data.map((d) => d.Volume);

  const ma20 = data.map((d) => d.MA20);
  const ma50 = data.map((d) => d.MA50);
  const ma100 = data.map((d) => d.MA100);

  const plotData = [
    {
      type: 'candlestick',
      x: dates,
      open: open,
      high: high,
      low: low,
      close: close,
      name: `${symbol} Price`,
      increasing: { line: { color: '#10b981' } },
      decreasing: { line: { color: '#f43f5e' } },
      yaxis: 'y1'
    },
    {
      type: 'bar',
      x: dates,
      y: volume,
      name: 'Volume',
      marker: {
        color: close.map((c, i) => (c >= open[i] ? 'rgba(16, 185, 129, 0.4)' : 'rgba(244, 63, 94, 0.4)'))
      },
      yaxis: 'y2'
    }
  ];

  if (showMA20) {
    plotData.push({
      type: 'scatter',
      mode: 'lines',
      x: dates,
      y: ma20,
      name: 'SMA 20',
      line: { color: '#06b6d4', width: 1.5 }
    });
  }

  if (showMA50) {
    plotData.push({
      type: 'scatter',
      mode: 'lines',
      x: dates,
      y: ma50,
      name: 'SMA 50',
      line: { color: '#6366f1', width: 1.5 }
    });
  }

  if (showMA100) {
    plotData.push({
      type: 'scatter',
      mode: 'lines',
      x: dates,
      y: ma100,
      name: 'SMA 100',
      line: { color: '#f59e0b', width: 1.5 }
    });
  }

  const layout = {
    autosize: true,
    height: 480,
    margin: { l: 50, r: 40, t: 20, b: 40 },
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    showlegend: true,
    legend: {
      orientation: 'h',
      x: 0,
      y: 1.1,
      font: { color: '#94a3b8', size: 11 }
    },
    xaxis: {
      type: 'date',
      gridcolor: 'rgba(255, 255, 255, 0.05)',
      tickfont: { color: '#94a3b8', size: 10 },
      rangeslider: { visible: false }
    },
    yaxis: {
      title: 'Price ($)',
      gridcolor: 'rgba(255, 255, 255, 0.05)',
      tickfont: { color: '#94a3b8', size: 10 },
      domain: [0.25, 1]
    },
    yaxis2: {
      title: 'Volume',
      gridcolor: 'rgba(255, 255, 255, 0.03)',
      tickfont: { color: '#64748b', size: 9 },
      domain: [0, 0.2]
    }
  };

  return (
    <div className="glass-card p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
        <div>
          <h2 className="text-base font-bold text-slate-100">{symbol} Price & Volume Candlestick Chart</h2>
          <p className="text-xs text-slate-400">Interactive OHLC candlestick view with technical moving average overlays</p>
        </div>

        {/* Moving Average Toggles */}
        <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-xl p-1 text-xs">
          <button
            onClick={() => setShowMA20(!showMA20)}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
              showMA20 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-500'
            }`}
          >
            SMA 20
          </button>
          <button
            onClick={() => setShowMA50(!showMA50)}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
              showMA50 ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-500'
            }`}
          >
            SMA 50
          </button>
          <button
            onClick={() => setShowMA100(!showMA100)}
            className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
              showMA100 ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'text-slate-500'
            }`}
          >
            SMA 100
          </button>
        </div>
      </div>

      <div className="w-full">
        <Plot
          data={plotData}
          layout={layout}
          config={{ responsive: true, displayModeBar: true, displaylogo: false }}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
};

export default CandlestickChart;
