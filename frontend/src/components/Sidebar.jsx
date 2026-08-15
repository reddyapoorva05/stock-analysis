import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart2, 
  TrendingUp, 
  Cpu, 
  PieChart, 
  Newspaper, 
  Info, 
  ShieldAlert,
  Zap
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Market Overview', path: '/', icon: BarChart2 },
    { name: 'Stock Analysis', path: '/analysis', icon: TrendingUp },
    { name: 'AI Prediction', path: '/prediction', icon: Cpu },
    { name: 'Portfolio Tracker', path: '/portfolio', icon: PieChart },
    { name: 'News & Sentiment', path: '/news', icon: Newspaper },
    { name: 'About Project', path: '/about', icon: Info },
  ];

  return (
    <aside className="w-64 bg-[#0d1322] border-r border-slate-800/80 flex flex-col justify-between hidden md:flex min-h-screen sticky top-0 z-30">
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-xl shadow-lg shadow-cyan-500/20">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 text-lg leading-tight">
              AlphaStock AI
            </h1>
            <p className="text-[11px] text-slate-400 font-medium">B.E. Data Science System</p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="p-3 space-y-1.5 mt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shadow-md shadow-cyan-500/5'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer System Status */}
      <div className="p-4 m-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-slate-400 font-medium">Forecasting Engine</span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            ACTIVE
          </span>
        </div>
        <p className="text-[11px] text-slate-500 leading-snug">
          Powered by XGBoost & PyTorch LSTM models
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
