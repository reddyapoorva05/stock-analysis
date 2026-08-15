import React from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';

const RecommendationCard = ({ recommendation }) => {
  if (!recommendation) return null;

  const rating = recommendation.recommendation || 'Hold';
  const score = recommendation.score || 0;
  const reasons = recommendation.reasons || [];
  const tech = recommendation.technical_summary || {};

  const getBadgeStyle = () => {
    switch (rating) {
      case 'Strong Buy':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 glow-emerald';
      case 'Buy':
        return 'bg-green-500/20 text-green-400 border-green-500/40';
      case 'Hold':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'Sell':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/40';
      case 'Strong Sell':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/40 glow-rose';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-slate-100">AI Investment Recommendation</h3>
          </div>
          <span className="text-xs text-slate-400 font-medium">Multi-Factor Engine</span>
        </div>

        {/* Big Rating Badge */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/80 border border-slate-800 mb-4">
          <div>
            <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Synthesized Rating</span>
            <div className="text-2xl font-black text-slate-100 tracking-tight mt-0.5">{rating}</div>
          </div>
          <div className={`px-4 py-2 rounded-xl border text-sm font-extrabold shadow-lg ${getBadgeStyle()}`}>
            {score > 0 ? `+${score}` : score} PTS
          </div>
        </div>

        {/* Driving Technical Rationale */}
        <div className="space-y-2 mb-4">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Key Technical Rationale:</h4>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-2 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Technical Summary Pills */}
      <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-800/80 text-center text-xs">
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
          <div className="text-[10px] text-slate-400 font-medium">RSI</div>
          <div className="font-bold text-slate-100 mt-0.5">{tech.rsi}</div>
        </div>
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
          <div className="text-[10px] text-slate-400 font-medium">MACD</div>
          <div className="font-bold text-slate-100 mt-0.5">{tech.macd}</div>
        </div>
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
          <div className="text-[10px] text-slate-400 font-medium">Vol. (20d)</div>
          <div className="font-bold text-slate-100 mt-0.5">{tech.volatility}%</div>
        </div>
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/60">
          <div className="text-[10px] text-slate-400 font-medium">ML Return</div>
          <div className={`font-bold mt-0.5 ${tech.forecast_change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {tech.forecast_change}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationCard;
