import React, { useState, useEffect } from 'react';
import { getStockAnalysis } from '../services/api';
import OverviewCard from '../components/OverviewCard';
import CandlestickChart from '../components/CandlestickChart';
import TechnicalChart from '../components/TechnicalChart';
import { Building2, DollarSign, Award, PieChart, Users, Calendar } from 'lucide-react';

const StockAnalysis = ({ selectedStock, period }) => {
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAnalysis = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getStockAnalysis(selectedStock, period);
        setStockData(res);
      } catch (err) {
        setError(err.response?.data?.detail || err.message || 'Failed to fetch stock data');
      } finally {
        setLoading(false);
      }
    };
    loadAnalysis();
  }, [selectedStock, period]);

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-slate-400">Processing Data Pipeline for {selectedStock}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card p-6 rounded-2xl border border-rose-500/30 text-center space-y-3">
        <div className="text-rose-400 font-bold text-base">Error Loading Stock Analysis</div>
        <p className="text-xs text-slate-400">{error}</p>
      </div>
    );
  }

  const info = stockData?.info || {};
  const data = stockData?.data || [];
  const analytics = stockData?.analytics || {};
  const lastRecord = data[data.length - 1] || {};

  return (
    <div className="space-y-6 pb-10">
      {/* Stock Header Title */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-100">{info.longName} ({info.input_symbol})</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              {info.symbol}
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium mt-1">
            Sector: <span className="text-slate-200">{info.sector}</span> | Industry: <span className="text-slate-200">{info.industry}</span>
          </p>
        </div>
      </div>

      {/* Top Overview Metric Cards */}
      <OverviewCard info={info} lastRecord={lastRecord} />

      {/* Main Candlestick Chart */}
      <CandlestickChart data={data} symbol={info.symbol} />

      {/* Technical Indicators & EDA */}
      <TechnicalChart data={data} analytics={analytics} symbol={info.symbol} />

      {/* Company Fundamentals Module */}
      <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-slate-100">Company Information & Fundamentals</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 font-medium block mb-1">Market Cap</span>
            <span className="text-sm font-bold text-slate-100">${(info.marketCap || 0).toLocaleString()}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 font-medium block mb-1">P/E Ratio (TTM)</span>
            <span className="text-sm font-bold text-slate-100">{info.trailingPE || 'N/A'}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 font-medium block mb-1">Dividend Yield</span>
            <span className="text-sm font-bold text-slate-100">{((info.dividendYield || 0) * 100).toFixed(2)}%</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 font-medium block mb-1">52-Week High</span>
            <span className="text-sm font-bold text-emerald-400">${info.fiftyTwoWeekHigh?.toFixed(2)}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 font-medium block mb-1">52-Week Low</span>
            <span className="text-sm font-bold text-rose-400">${info.fiftyTwoWeekLow?.toFixed(2)}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-400 font-medium block mb-1">Chief Executive Officer</span>
            <span className="text-sm font-bold text-slate-100 truncate block">{info.ceo || 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockAnalysis;
