import React, { useState, useEffect } from 'react';
import { getMarketOverview, getGainersLosers } from '../services/api';
import { TrendingUp, TrendingDown, Flame, BarChart3, Layers, ArrowUpRight, Activity } from 'lucide-react';

const Home = ({ onSelectStock }) => {
  const [indices, setIndices] = useState([]);
  const [gainers, setGainers] = useState([]);
  const [losers, setLosers] = useState([]);
  const [heatmap, setHeatmap] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const overviewData = await getMarketOverview();
        const performersData = await getGainersLosers();
        setIndices(overviewData.indices || []);
        setGainers(performersData.top_gainers || []);
        setLosers(performersData.top_losers || []);
        setHeatmap(performersData.heatmap || []);
      } catch (err) {
        console.error("Failed to load market home data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-6 pb-10">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 border border-slate-800 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold">
            <Activity className="w-3.5 h-3.5" />
            <span>AI-POWERED QUANTITATIVE INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight leading-snug">
            Stock Market Analysis, Forecasting & Investment Recommendation System
          </h1>
          <p className="text-sm text-slate-400 font-medium leading-relaxed">
            Real-time market analytics, multi-factor quantitative feature engineering, Machine Learning & Deep Learning time-series forecasting, and automated investment signals.
          </p>
        </div>
      </div>

      {/* Live Market Indices Ticker Strip */}
      <div>
        <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">Live Market Overview</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {indices.map((idx, i) => {
            const isPos = idx.change >= 0;
            return (
              <div key={i} className="glass-card glass-card-hover p-3.5 rounded-2xl border border-slate-800">
                <div className="text-xs font-bold text-slate-300 truncate">{idx.name}</div>
                <div className="text-base font-extrabold text-slate-100 mt-1">${idx.price.toLocaleString()}</div>
                <div className={`text-[11px] font-bold mt-0.5 flex items-center gap-1 ${isPos ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isPos ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{isPos ? '+' : ''}{idx.change} ({isPos ? '+' : ''}{idx.change_percent}%)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Gainers and Losers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Gainers */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-slate-100">Top Market Gainers</h3>
          </div>
          <div className="space-y-2">
            {gainers.map((g, i) => (
              <div
                key={i}
                onClick={() => onSelectStock(g.full_symbol)}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:bg-slate-800/50 cursor-pointer transition-all"
              >
                <div>
                  <div className="font-bold text-xs text-slate-100 flex items-center gap-1.5">
                    <span>{g.symbol}</span>
                    <ArrowUpRight className="w-3 h-3 text-cyan-400" />
                  </div>
                  <div className="text-[11px] text-slate-400 truncate max-w-[160px]">{g.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-xs text-slate-200">${g.price}</div>
                  <div className="text-[11px] font-bold text-emerald-400">+{g.change_percent}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Losers */}
        <div className="glass-card p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-rose-400" />
            <h3 className="text-base font-bold text-slate-100">Top Market Decliners</h3>
          </div>
          <div className="space-y-2">
            {losers.map((l, i) => (
              <div
                key={i}
                onClick={() => onSelectStock(l.full_symbol)}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:bg-slate-800/50 cursor-pointer transition-all"
              >
                <div>
                  <div className="font-bold text-xs text-slate-100 flex items-center gap-1.5">
                    <span>{l.symbol}</span>
                    <ArrowUpRight className="w-3 h-3 text-cyan-400" />
                  </div>
                  <div className="text-[11px] text-slate-400 truncate max-w-[160px]">{l.name}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-xs text-slate-200">${l.price}</div>
                  <div className="text-[11px] font-bold text-rose-400">{l.change_percent}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Heatmap */}
      <div className="glass-card p-5 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-slate-100">Sector Performance Heatmap</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {heatmap.map((h, i) => {
            const isPos = h.performance >= 0;
            return (
              <div
                key={i}
                className={`p-4 rounded-xl border flex flex-col justify-between ${
                  isPos
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}
              >
                <div className="text-xs font-bold truncate">{h.sector}</div>
                <div className="text-lg font-black mt-2">
                  {isPos ? '+' : ''}{h.performance}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;
