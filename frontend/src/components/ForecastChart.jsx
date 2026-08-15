import React from 'react';
import Plot from 'react-plotly.js';
import { TrendingUp, Sparkles } from 'lucide-react';

const ForecastChart = ({ forecast, horizon, onSelectHorizon, modelName, onSelectModel }) => {
  if (!forecast) return null;

  const histDates = forecast.historical_dates || [];
  const histPrices = forecast.historical_prices || [];
  const fDates = forecast.forecast_dates || [];
  const fPrices = forecast.forecast_prices || [];
  const lowerBound = forecast.lower_bound || [];
  const upperBound = forecast.upper_bound || [];

  const horizonOptions = [
    { id: '1d', label: 'Next Day' },
    { id: '1w', label: 'Next Week' },
    { id: '1m', label: 'Next Month' },
    { id: '3m', label: 'Next 3 Months' }
  ];

  const modelOptions = ['XGBoost', 'Random Forest', 'Linear Regression'];

  // Plotly data setup
  const plotData = [
    {
      type: 'scatter',
      mode: 'lines',
      x: histDates,
      y: histPrices,
      name: 'Historical Price',
      line: { color: '#06b6d4', width: 2 }
    },
    {
      type: 'scatter',
      mode: 'lines+markers',
      x: [histDates[histDates.length - 1], ...fDates],
      y: [histPrices[histPrices.length - 1], ...fPrices],
      name: `Predicted (${modelName})`,
      line: { color: '#10b981', width: 2.5, dash: 'solid' },
      marker: { color: '#10b981', size: 6 }
    },
    {
      type: 'scatter',
      mode: 'lines',
      x: fDates,
      y: upperBound,
      name: 'Upper 95% CI',
      line: { color: 'rgba(16, 185, 129, 0.3)', dash: 'dot', width: 1 },
      showlegend: false
    },
    {
      type: 'scatter',
      mode: 'lines',
      x: fDates,
      y: lowerBound,
      name: 'Lower 95% CI',
      fill: 'tonexty',
      fillcolor: 'rgba(16, 185, 129, 0.1)',
      line: { color: 'rgba(16, 185, 129, 0.3)', dash: 'dot', width: 1 },
      showlegend: true
    }
  ];

  const layout = {
    autosize: true,
    height: 420,
    margin: { l: 45, r: 25, t: 20, b: 40 },
    paper_bgcolor: 'transparent',
    plot_bgcolor: 'transparent',
    showlegend: true,
    legend: { orientation: 'h', x: 0, y: 1.1, font: { color: '#94a3b8', size: 10 } },
    xaxis: { gridcolor: 'rgba(255, 255, 255, 0.05)', tickfont: { color: '#94a3b8', size: 10 } },
    yaxis: { title: 'Price ($)', gridcolor: 'rgba(255, 255, 255, 0.05)', tickfont: { color: '#94a3b8', size: 10 } }
  };

  const isPositive = (forecast.projected_change_percent || 0) >= 0;

  return (
    <div className="glass-card p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            Time-Series Price Forecasting & Confidence Bounds
          </h3>
          <p className="text-xs text-slate-400">
            Actual vs Predicted trajectory with 95% volatility confidence intervals
          </p>
        </div>

        {/* Horizon & Model Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 text-xs">
            {horizonOptions.map((h) => (
              <button
                key={h.id}
                onClick={() => onSelectHorizon(h.id)}
                className={`px-3 py-1 font-semibold rounded-lg transition-all ${
                  horizon === h.id
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>

          <select
            value={modelName}
            onChange={(e) => onSelectModel(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-200 font-semibold text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-cyan-500"
          >
            {modelOptions.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Projected Return Highlight */}
      <div className="mb-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">Projected Return ({horizon.toUpperCase()})</span>
        <span className={`font-bold flex items-center gap-1 text-sm ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
          <TrendingUp className={`w-4 h-4 ${!isPositive ? 'rotate-180' : ''}`} />
          {isPositive ? '+' : ''}{forecast.projected_change_percent}%
        </span>
      </div>

      <div className="w-full">
        <Plot
          data={plotData}
          layout={layout}
          config={{ responsive: true, displaylogo: false }}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
};

export default ForecastChart;
