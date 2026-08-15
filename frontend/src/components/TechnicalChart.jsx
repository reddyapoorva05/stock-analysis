import React, { useState } from 'react';
import Plot from 'react-plotly.js';

const TechnicalChart = ({ data, analytics, symbol }) => {
  const [activeTab, setActiveTab] = useState('rsi');

  if (!data || data.length === 0) return null;

  const dates = data.map((d) => d.Date_Str);
  const close = data.map((d) => d.Close);
  const rsi = data.map((d) => d.RSI);
  const macd = data.map((d) => d.MACD);
  const macdSignal = data.map((d) => d.MACD_Signal);
  const macdHist = data.map((d) => d.MACD_Hist);
  const bbUpper = data.map((d) => d.BB_Upper);
  const bbMiddle = data.map((d) => d.BB_Middle);
  const bbLower = data.map((d) => d.BB_Lower);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'rsi':
        return (
          <Plot
            data={[
              {
                type: 'scatter',
                mode: 'lines',
                x: dates,
                y: rsi,
                name: 'RSI (14)',
                line: { color: '#06b6d4', width: 2 }
              },
              {
                type: 'scatter',
                mode: 'lines',
                x: [dates[0], dates[dates.length - 1]],
                y: [70, 70],
                name: 'Overbought (70)',
                line: { color: '#f43f5e', dash: 'dash', width: 1 }
              },
              {
                type: 'scatter',
                mode: 'lines',
                x: [dates[0], dates[dates.length - 1]],
                y: [30, 30],
                name: 'Oversold (30)',
                line: { color: '#10b981', dash: 'dash', width: 1 }
              }
            ]}
            layout={{
              height: 350,
              margin: { l: 40, r: 20, t: 20, b: 35 },
              paper_bgcolor: 'transparent',
              plot_bgcolor: 'transparent',
              xaxis: { gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } },
              yaxis: { range: [0, 100], gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } },
              showlegend: true,
              legend: { orientation: 'h', font: { color: '#94a3b8', size: 10 } }
            }}
            config={{ responsive: true, displaylogo: false }}
            style={{ width: '100%', height: '100%' }}
          />
        );

      case 'macd':
        return (
          <Plot
            data={[
              {
                type: 'scatter',
                mode: 'lines',
                x: dates,
                y: macd,
                name: 'MACD',
                line: { color: '#06b6d4', width: 2 }
              },
              {
                type: 'scatter',
                mode: 'lines',
                x: dates,
                y: macdSignal,
                name: 'Signal Line',
                line: { color: '#f59e0b', width: 1.5 }
              },
              {
                type: 'bar',
                x: dates,
                y: macdHist,
                name: 'Histogram',
                marker: {
                  color: macdHist.map((h) => (h >= 0 ? 'rgba(16, 185, 129, 0.5)' : 'rgba(244, 63, 94, 0.5)'))
                }
              }
            ]}
            layout={{
              height: 350,
              margin: { l: 40, r: 20, t: 20, b: 35 },
              paper_bgcolor: 'transparent',
              plot_bgcolor: 'transparent',
              xaxis: { gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } },
              yaxis: { gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } },
              showlegend: true,
              legend: { orientation: 'h', font: { color: '#94a3b8', size: 10 } }
            }}
            config={{ responsive: true, displaylogo: false }}
            style={{ width: '100%', height: '100%' }}
          />
        );

      case 'bollinger':
        return (
          <Plot
            data={[
              {
                type: 'scatter',
                mode: 'lines',
                x: dates,
                y: close,
                name: 'Price',
                line: { color: '#f8fafc', width: 1.5 }
              },
              {
                type: 'scatter',
                mode: 'lines',
                x: dates,
                y: bbUpper,
                name: 'Upper Band',
                line: { color: '#6366f1', dash: 'dot', width: 1 }
              },
              {
                type: 'scatter',
                mode: 'lines',
                x: dates,
                y: bbMiddle,
                name: 'Middle (MA20)',
                line: { color: '#06b6d4', width: 1.5 }
              },
              {
                type: 'scatter',
                mode: 'lines',
                x: dates,
                y: bbLower,
                name: 'Lower Band',
                fill: 'tonexty',
                fillcolor: 'rgba(99, 102, 241, 0.08)',
                line: { color: '#6366f1', dash: 'dot', width: 1 }
              }
            ]}
            layout={{
              height: 350,
              margin: { l: 40, r: 20, t: 20, b: 35 },
              paper_bgcolor: 'transparent',
              plot_bgcolor: 'transparent',
              xaxis: { gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } },
              yaxis: { gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } },
              showlegend: true,
              legend: { orientation: 'h', font: { color: '#94a3b8', size: 10 } }
            }}
            config={{ responsive: true, displaylogo: false }}
            style={{ width: '100%', height: '100%' }}
          />
        );

      case 'returns':
        const hist = analytics?.return_histogram;
        return (
          <Plot
            data={[
              {
                type: 'bar',
                x: hist?.bin_edges?.slice(0, -1) || [],
                y: hist?.counts || [],
                marker: { color: '#06b6d4' },
                name: 'Daily Return Frequency'
              }
            ]}
            layout={{
              height: 350,
              margin: { l: 40, r: 20, t: 20, b: 35 },
              paper_bgcolor: 'transparent',
              plot_bgcolor: 'transparent',
              xaxis: { title: 'Daily Return (%)', gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } },
              yaxis: { title: 'Count', gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } }
            }}
            config={{ responsive: true, displaylogo: false }}
            style={{ width: '100%', height: '100%' }}
          />
        );

      case 'monthly':
        const monthly = analytics?.monthly_returns;
        return (
          <Plot
            data={[
              {
                type: 'bar',
                x: monthly?.labels || [],
                y: monthly?.values || [],
                marker: {
                  color: (monthly?.values || []).map((v) => (v >= 0 ? '#10b981' : '#f43f5e'))
                },
                name: 'Monthly Return (%)'
              }
            ]}
            layout={{
              height: 350,
              margin: { l: 40, r: 20, t: 20, b: 35 },
              paper_bgcolor: 'transparent',
              plot_bgcolor: 'transparent',
              xaxis: { gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 9 } },
              yaxis: { title: 'Return (%)', gridcolor: 'rgba(255,255,255,0.05)', tickfont: { color: '#94a3b8', size: 10 } }
            }}
            config={{ responsive: true, displaylogo: false }}
            style={{ width: '100%', height: '100%' }}
          />
        );

      case 'heatmap':
        const corr = analytics?.correlation_matrix || {};
        const keys = Object.keys(corr);
        const zValues = keys.map((k1) => keys.map((k2) => corr[k1]?.[k2] || 0));

        return (
          <Plot
            data={[
              {
                type: 'heatmap',
                x: keys,
                y: keys,
                z: zValues,
                colorscale: 'Viridis'
              }
            ]}
            layout={{
              height: 350,
              margin: { l: 70, r: 20, t: 20, b: 70 },
              paper_bgcolor: 'transparent',
              plot_bgcolor: 'transparent',
              xaxis: { tickfont: { color: '#94a3b8', size: 10 } },
              yaxis: { tickfont: { color: '#94a3b8', size: 10 } }
            }}
            config={{ responsive: true, displaylogo: false }}
            style={{ width: '100%', height: '100%' }}
          />
        );

      default:
        return null;
    }
  };

  const tabs = [
    { id: 'rsi', label: 'RSI Indicator' },
    { id: 'macd', label: 'MACD' },
    { id: 'bollinger', label: 'Bollinger Bands' },
    { id: 'returns', label: 'Daily Return Dist' },
    { id: 'monthly', label: 'Monthly Performance' },
    { id: 'heatmap', label: 'Correlation Heatmap' }
  ];

  return (
    <div className="glass-card p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-100">{symbol} Technical Indicators & Analytics</h2>
          <p className="text-xs text-slate-400">Deep exploratory data analysis dashboard</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full">{renderTabContent()}</div>
    </div>
  );
};

export default TechnicalChart;
