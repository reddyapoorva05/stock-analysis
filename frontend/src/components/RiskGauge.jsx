import React from 'react';
import { ShieldAlert, Activity, ArrowDownRight, Percent, BarChart3 } from 'lucide-react';

const RiskGauge = ({ risk }) => {
  if (!risk) return null;

  const riskScore = risk.risk_score || 35;
  const level = risk.risk_level || 'Medium Risk';

  const getLevelStyle = () => {
    if (level.includes('Low')) return 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30';
    if (level.includes('Medium')) return 'text-amber-400 bg-amber-500/20 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/20 border-rose-500/30';
  };

  return (
    <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-slate-100">Financial Risk Assessment</h3>
          </div>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getLevelStyle()}`}>
            {level}
          </span>
        </div>

        {/* Risk Score Progress Bar */}
        <div className="mb-5 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
            <span>Composite Risk Score</span>
            <span className="text-base font-black text-cyan-400">{riskScore} / 100</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-slate-700/50">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                riskScore < 35
                  ? 'bg-gradient-to-r from-emerald-500 to-green-400'
                  : riskScore < 65
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                  : 'bg-gradient-to-r from-rose-500 to-red-400'
              }`}
              style={{ width: `${riskScore}%` }}
            />
          </div>
        </div>

        {/* Detailed Risk Parameters */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>Ann. Volatility</span>
            </div>
            <div className="text-base font-bold text-slate-100">{risk.annualized_volatility}%</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <ArrowDownRight className="w-3.5 h-3.5 text-rose-400" />
              <span>Max Drawdown</span>
            </div>
            <div className="text-base font-bold text-slate-100">{risk.max_drawdown}%</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <Percent className="w-3.5 h-3.5 text-emerald-400" />
              <span>Sharpe Ratio</span>
            </div>
            <div className="text-base font-bold text-slate-100">{risk.sharpe_ratio}</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
              <BarChart3 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Beta vs Benchmark</span>
            </div>
            <div className="text-base font-bold text-slate-100">{risk.beta}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskGauge;
