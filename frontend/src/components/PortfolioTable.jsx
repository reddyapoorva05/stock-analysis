import React, { useState } from 'react';
import { Plus, Trash2, TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import Plot from 'react-plotly.js';

const PortfolioTable = ({ portfolioData, onAddItem, onDeleteItem }) => {
  const [ticker, setTicker] = useState('');
  const [quantity, setQuantity] = useState('');
  const [buyPrice, setBuyPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ticker && quantity && buyPrice) {
      onAddItem(ticker.toUpperCase(), parseFloat(quantity), parseFloat(buyPrice));
      setTicker('');
      setQuantity('');
      setBuyPrice('');
    }
  };

  const totalInvested = portfolioData?.total_investment || 0;
  const currentValue = portfolioData?.current_value || 0;
  const totalPnL = portfolioData?.total_profit_loss || 0;
  const pnlPct = portfolioData?.profit_loss_percent || 0;
  const isPositive = totalPnL >= 0;

  const holdings = portfolioData?.holdings || [];
  const allocation = portfolioData?.allocation || [];

  return (
    <div className="space-y-6">
      {/* Portfolio Summary Overview Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400 font-medium">Total Invested</div>
            <div className="text-xl font-black text-slate-100 mt-1">${totalInvested.toLocaleString()}</div>
          </div>
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400 font-medium">Current Portfolio Value</div>
            <div className="text-xl font-black text-slate-100 mt-1">${currentValue.toLocaleString()}</div>
          </div>
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400 font-medium">Total Profit / Loss</div>
            <div className={`text-xl font-black mt-1 ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isPositive ? '+' : ''}${totalPnL.toLocaleString()} ({isPositive ? '+' : ''}{pnlPct}%)
            </div>
          </div>
          <div className={`p-3 rounded-xl border ${isPositive ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
            {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400 font-medium">Est. Portfolio Volatility</div>
            <div className="text-xl font-black text-amber-400 mt-1">{portfolioData?.portfolio_volatility || 14.5}%</div>
          </div>
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Add Holding Form & Allocation Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Holdings Form & Table */}
        <div className="lg:col-span-2 glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-100">Add Stock Holding</h3>
            <span className="text-xs text-slate-400">US or Indian Stock Tickers</span>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Ticker (e.g. AAPL, TCS)"
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              required
            />
            <input
              type="number"
              step="any"
              placeholder="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              required
            />
            <input
              type="number"
              step="any"
              placeholder="Buy Price ($ or ₹)"
              value={buyPrice}
              onChange={(e) => setBuyPrice(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              required
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs rounded-xl py-2 shadow-lg shadow-cyan-500/15 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Position</span>
            </button>
          </form>

          {/* Holdings Table */}
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-3 py-2.5">Asset / Ticker</th>
                  <th className="px-3 py-2.5">Qty</th>
                  <th className="px-3 py-2.5">Buy Price</th>
                  <th className="px-3 py-2.5">Current</th>
                  <th className="px-3 py-2.5">Invested</th>
                  <th className="px-3 py-2.5">Current Value</th>
                  <th className="px-3 py-2.5">P / L</th>
                  <th className="px-3 py-2.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {holdings.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-6 text-slate-500 italic">
                      No holdings in portfolio yet. Add positions above.
                    </td>
                  </tr>
                ) : (
                  holdings.map((h) => {
                    const posPnl = h.profit_loss >= 0;
                    return (
                      <tr key={h.id} className="hover:bg-slate-800/40">
                        <td className="px-3 py-2.5 font-bold text-slate-100">{h.ticker}</td>
                        <td className="px-3 py-2.5">{h.quantity}</td>
                        <td className="px-3 py-2.5">${h.buy_price}</td>
                        <td className="px-3 py-2.5 text-cyan-400 font-semibold">${h.current_price}</td>
                        <td className="px-3 py-2.5">${h.total_invested}</td>
                        <td className="px-3 py-2.5 font-bold text-slate-100">${h.current_value}</td>
                        <td className={`px-3 py-2.5 font-bold ${posPnl ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {posPnl ? '+' : ''}${h.profit_loss} ({posPnl ? '+' : ''}{h.profit_loss_percent}%)
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          <button
                            onClick={() => onDeleteItem(h.id)}
                            className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Portfolio Allocation Pie */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-100 mb-1">Portfolio Allocation</h3>
            <p className="text-xs text-slate-400 mb-3">Asset distribution percentage</p>
          </div>

          <div className="w-full">
            {allocation.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-xs text-slate-500 italic">
                Add stocks to view allocation pie chart
              </div>
            ) : (
              <Plot
                data={[
                  {
                    type: 'pie',
                    labels: allocation.map((a) => a.ticker),
                    values: allocation.map((a) => a.value),
                    hole: 0.4,
                    marker: {
                      colors: ['#06b6d4', '#10b981', '#6366f1', '#f59e0b', '#ec4899', '#8b5cf6']
                    },
                    textinfo: 'label+percent',
                    insidetextorientation: 'radial'
                  }
                ]}
                layout={{
                  height: 280,
                  margin: { l: 10, r: 10, t: 10, b: 10 },
                  paper_bgcolor: 'transparent',
                  plot_bgcolor: 'transparent',
                  showlegend: false
                }}
                config={{ responsive: true, displaylogo: false }}
                style={{ width: '100%', height: '100%' }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioTable;
