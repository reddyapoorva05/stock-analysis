import React, { useState } from 'react';
import { Search, Download, Globe, Sparkles, ChevronDown, FileText, Table, FileSpreadsheet } from 'lucide-react';

const PRESET_STOCKS = [
  { symbol: 'AAPL', label: 'Apple' },
  { symbol: 'NVDA', label: 'Nvidia' },
  { symbol: 'TSLA', label: 'Tesla' },
  { symbol: 'MSFT', label: 'Microsoft' },
  { symbol: 'RELIANCE', label: 'Reliance' },
  { symbol: 'TCS', label: 'TCS' },
  { symbol: 'INFY', label: 'Infosys' },
  { symbol: 'HDFCBANK', label: 'HDFC Bank' }
];

const PERIOD_OPTIONS = [
  { id: '1m', label: '1M' },
  { id: '3m', label: '3M' },
  { id: '6m', label: '6M' },
  { id: '1y', label: '1Y' },
  { id: '5y', label: '5Y' },
  { id: 'max', label: 'MAX' }
];

const Navbar = ({ selectedStock, onSelectStock, period, onSelectPeriod, onExport }) => {
  const [searchInput, setSearchInput] = useState('');
  const [showExportMenu, setShowExportMenu] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSelectStock(searchInput.trim().toUpperCase());
      setSearchInput('');
    }
  };

  return (
    <header className="bg-[#0d1322]/80 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-20 px-4 md:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
      {/* Search & Stock Selector */}
      <div className="flex items-center gap-3 flex-1 min-w-[280px]">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search US or Indian Ticker (e.g. AAPL, TSLA, RELIANCE, TCS)..."
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all"
          />
        </form>

        {/* Quick Stock Chips */}
        <div className="hidden lg:flex items-center gap-1.5 overflow-x-auto py-1">
          {PRESET_STOCKS.map((stock) => (
            <button
              key={stock.symbol}
              onClick={() => onSelectStock(stock.symbol)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                selectedStock.toUpperCase().includes(stock.symbol)
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-slate-800/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {stock.symbol}
            </button>
          ))}
        </div>
      </div>

      {/* Period Picker & Export Button */}
      <div className="flex items-center gap-3">
        {/* Period selector */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1">
          {PERIOD_OPTIONS.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectPeriod(p.id)}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                period === p.id
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Export Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-cyan-500/15 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {showExportMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 py-1.5 space-y-1">
              <button
                onClick={() => { onExport('pdf'); setShowExportMenu(false); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 font-medium transition-all"
              >
                <FileText className="w-4 h-4 text-rose-400" />
                <span>PDF Analysis Report</span>
              </button>
              <button
                onClick={() => { onExport('excel'); setShowExportMenu(false); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 font-medium transition-all"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span>Excel Spreadsheet</span>
              </button>
              <button
                onClick={() => { onExport('csv'); setShowExportMenu(false); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 font-medium transition-all"
              >
                <Table className="w-4 h-4 text-amber-400" />
                <span>CSV Dataset</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
