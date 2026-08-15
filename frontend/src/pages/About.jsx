import React from 'react';
import { Cpu, Database, Layers, BarChart2, ShieldCheck, FileSpreadsheet, Sparkles, CheckCircle2, Code2, Server, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="space-y-8 pb-12 max-w-6xl mx-auto">
      {/* Title */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40">
        <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-extrabold uppercase tracking-wider">
          FINAL-YEAR B.E. DATA SCIENCE PROJECT DEMONSTRATION
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-100 mt-3">
          AI-Powered Stock Market Analysis, Forecasting, and Investment Recommendation System
        </h1>
        <p className="text-sm text-slate-400 mt-2 leading-relaxed">
          An end-to-end production-ready quantitative engineering platform integrating automated financial data extraction, technical feature generation, machine learning regression, deep learning sequence modeling (LSTM/GRU), multi-horizon price forecasting, natural language sentiment scoring, and risk management.
        </p>
      </div>

      {/* Technology Stack Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-cyan-400" />
          Technology Stack & Ecosystem
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="glass-card p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-cyan-400 font-bold mb-2">
              <Globe className="w-4 h-4" />
              <span>Frontend Layer</span>
            </div>
            <ul className="space-y-1 text-slate-300">
              <li>• React.js (Vite Engine)</li>
              <li>• Tailwind CSS (Custom Dark Theme)</li>
              <li>• Plotly.js & Chart.js</li>
              <li>• Lucide Icons & Framer Motion</li>
            </ul>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-emerald-400 font-bold mb-2">
              <Server className="w-4 h-4" />
              <span>Backend & API</span>
            </div>
            <ul className="space-y-1 text-slate-300">
              <li>• Python 3.14 & FastAPI</li>
              <li>• Uvicorn Async Server</li>
              <li>• SQLAlchemy & SQLite DB</li>
              <li>• RESTful Endpoint Architecture</li>
            </ul>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-indigo-400 font-bold mb-2">
              <Cpu className="w-4 h-4" />
              <span>Machine & Deep Learning</span>
            </div>
            <ul className="space-y-1 text-slate-300">
              <li>• Scikit-learn (LR, RF, DT)</li>
              <li>• XGBoost Regressor</li>
              <li>• PyTorch Neural Networks (LSTM & GRU)</li>
              <li>• VADER Sentiment Intensity Analyzer</li>
            </ul>
          </div>

          <div className="glass-card p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-amber-400 font-bold mb-2">
              <Database className="w-4 h-4" />
              <span>Data Pipeline & Export</span>
            </div>
            <ul className="space-y-1 text-slate-300">
              <li>• Yahoo Finance (yfinance API)</li>
              <li>• Pandas & NumPy</li>
              <li>• ReportLab PDF Generator</li>
              <li>• OpenPyXL & CSV Exporters</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Pipeline Architecture */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
          <Layers className="w-5 h-5 text-emerald-400" />
          End-to-End Data Pipeline Architecture
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
            <div className="font-bold text-cyan-400 text-sm">1. Ingestion & Cleaning</div>
            <p className="text-slate-300 leading-relaxed">
              Downloads raw ticker series via yfinance. Normalizes US & Indian ticker symbols (adding .NS automatically). Implements duplicate removal, date sorting, and forward/backward filling for non-trading weekend gaps.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
            <div className="font-bold text-indigo-400 text-sm">2. Feature Engineering</div>
            <p className="text-slate-300 leading-relaxed">
              Computes 15+ quantitative indicators: SMA (20, 50, 100), EMA20, RSI (14), MACD & Signal line, Bollinger Bands, ATR, 20-day Annualized Volatility, Daily/Log Returns, 10-day Momentum, and Lags (1, 2, 3, 5).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
            <div className="font-bold text-emerald-400 text-sm">3. ML/DL Modeling & Signals</div>
            <p className="text-slate-300 leading-relaxed">
              Trains & compares 6 models (LR, RF, XGBoost, DT, LSTM, GRU). Computes RMSE, MAE, MAPE, R². Generates 1D to 3M price forecasts with 95% confidence bounds and synthesizes Strong Buy/Sell investment signals.
            </p>
          </div>
        </div>
      </div>

      {/* Key Feature Checkmarks */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          System Capabilities Summary
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Support for US Stocks (AAPL, MSFT, TSLA, NVDA, AMZN, GOOGL, META)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Support for Indian NSE Stocks (RELIANCE, TCS, INFY, HDFCBANK, ICICIBANK, SBIN, WIPRO)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Custom Ticker Input Box for Any Valid Symbol</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Interactive Candlestick OHLC & Volume Subchart with Zoom & Hover</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Technical Exploratory Dashboard (RSI, MACD, Bollinger, Heatmap, Returns)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Quantitative Risk Assessment (Volatility, Drawdown, Sharpe Ratio, Beta, 0-100 Score)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Multi-asset Portfolio Tracker with Valuation & Allocation Pie Chart</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Live Financial News Feed with VADER Sentiment Intensity Analysis</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>One-Click Export to PDF, CSV, and Excel Spreadsheet Reports</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
