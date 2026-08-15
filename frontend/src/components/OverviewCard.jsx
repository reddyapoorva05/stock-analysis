import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Maximize2, Minimize2, BarChart2, Activity } from 'lucide-react';

const OverviewCard = ({ info, lastRecord }) => {
  if (!info || !lastRecord) return null;

  const currentPrice = info.currentPrice || lastRecord.Close || 0;
  const prevClose = lastRecord.Lag_1 || currentPrice;
  const change = currentPrice - prevClose;
  const changePct = prevClose ? (change / prevClose) * 100 : 0;
  const isPositive = change >= 0;

  const cards = [
    {
      title: 'Current Price',
      value: `${info.currency === 'INR' ? '₹' : '$'}${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtitle: `${info.longName || info.symbol}`,
      icon: DollarSign,
      color: 'cyan'
    },
    {
      title: "Today's Change",
      value: `${isPositive ? '+' : ''}${change.toFixed(2)} (${isPositive ? '+' : ''}${changePct.toFixed(2)}%)`,
      subtitle: isPositive ? 'Bullish expansion' : 'Bearish contraction',
      icon: isPositive ? TrendingUp : TrendingDown,
      color: isPositive ? 'emerald' : 'rose'
    },
    {
      title: 'Highest Price (Period)',
      value: `${info.currency === 'INR' ? '₹' : '$'}${info.fiftyTwoWeekHigh.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtitle: '52-Week Peak',
      icon: Maximize2,
      color: 'indigo'
    },
    {
      title: 'Lowest Price (Period)',
      value: `${info.currency === 'INR' ? '₹' : '$'}${info.fiftyTwoWeekLow.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      subtitle: '52-Week Trough',
      icon: Minimize2,
      color: 'amber'
    },
    {
      title: 'Trading Volume',
      value: (lastRecord.Volume || 0).toLocaleString(),
      subtitle: 'Shares Traded',
      icon: BarChart2,
      color: 'cyan'
    },
    {
      title: 'Market Trend',
      value: lastRecord.RSI > 55 ? 'Bullish Momentum' : (lastRecord.RSI < 45 ? 'Bearish Pressure' : 'Neutral Phase'),
      subtitle: `RSI Signal: ${lastRecord.RSI?.toFixed(1) || '50.0'}`,
      icon: Activity,
      color: lastRecord.RSI > 55 ? 'emerald' : (lastRecord.RSI < 45 ? 'rose' : 'amber')
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const colorClasses = {
          cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
          emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
          indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
          amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
        }[card.color] || 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';

        return (
          <div
            key={i}
            className="glass-card glass-card-hover p-4 rounded-2xl border flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-slate-400">{card.title}</span>
              <div className={`p-2 rounded-xl border ${colorClasses}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-lg font-bold text-slate-100 truncate">{card.value}</div>
              <div className="text-[11px] text-slate-500 font-medium truncate mt-0.5">{card.subtitle}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OverviewCard;
