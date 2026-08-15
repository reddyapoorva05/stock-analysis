import React from 'react';
import { Award, CheckCircle2, Cpu } from 'lucide-react';

const ModelComparisonTable = ({ comparison, bestModel }) => {
  if (!comparison) return null;

  return (
    <div className="glass-card p-5 rounded-2xl border border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" />
            Machine Learning & Deep Learning Model Comparison
          </h3>
          <p className="text-xs text-slate-400">
            Performance evaluation metrics across Traditional ML and Deep Learning architectures
          </p>
        </div>

        {bestModel && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-emerald-400 font-semibold text-xs shadow-md shadow-emerald-500/10">
            <Award className="w-4 h-4 text-emerald-400" />
            <span>Optimal Model: {bestModel}</span>
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-900/80 text-slate-400 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="px-4 py-3">Model Architecture</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">RMSE ($)</th>
              <th className="px-4 py-3">MAE ($)</th>
              <th className="px-4 py-3">MAPE (%)</th>
              <th className="px-4 py-3">R² Score</th>
              <th className="px-4 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-medium">
            {Object.entries(comparison).map(([modelName, metrics]) => {
              const isBest = modelName === bestModel;
              const isDeepLearning = modelName === 'LSTM' || modelName === 'GRU';

              return (
                <tr
                  key={modelName}
                  className={`transition-colors ${
                    isBest ? 'bg-cyan-500/10 hover:bg-cyan-500/15' : 'hover:bg-slate-800/40'
                  }`}
                >
                  <td className="px-4 py-3 font-bold text-slate-100 flex items-center gap-2">
                    {modelName}
                    {isBest && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                  </td>
                  <td className="px-4 py-3 text-slate-400">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        isDeepLearning
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {isDeepLearning ? 'Deep Learning' : 'Traditional ML'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-200">{metrics.rmse}</td>
                  <td className="px-4 py-3 text-slate-200">{metrics.mae}</td>
                  <td className="px-4 py-3 text-slate-200">{metrics.mape}%</td>
                  <td className="px-4 py-3 font-bold text-cyan-400">{metrics.r2}</td>
                  <td className="px-4 py-3 text-right">
                    {isBest ? (
                      <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-bold">
                        RANK #1
                      </span>
                    ) : (
                      <span className="text-slate-500 text-[11px]">Evaluated</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ModelComparisonTable;
