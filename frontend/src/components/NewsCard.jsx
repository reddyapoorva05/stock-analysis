import React from 'react';
import { Newspaper, ExternalLink, ThumbsUp, ThumbsDown, Minus } from 'lucide-react';
import Plot from 'react-plotly.js';

const NewsCard = ({ newsData, symbol }) => {
  if (!newsData) return null;

  const articles = newsData.articles || [];
  const summary = newsData.sentiment_summary || {};

  const getSentimentBadge = (sentiment) => {
    switch (sentiment) {
      case 'Positive':
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <ThumbsUp className="w-3 h-3" />
            Positive
          </span>
        );
      case 'Negative':
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
            <ThumbsDown className="w-3 h-3" />
            Negative
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
            <Minus className="w-3 h-3" />
            Neutral
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Sentiment Analytics Header */}
      <div className="glass-card p-5 rounded-2xl border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm mb-1">
            <Newspaper className="w-4 h-4" />
            <span>Sentiment Breakdown: {symbol}</span>
          </div>
          <h3 className="text-xl font-extrabold text-slate-100">
            Overall Sentiment: <span className="text-cyan-400">{summary.overall_sentiment || 'Neutral'}</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            VADER Natural Language Processing analyzed {summary.total_articles || 0} financial headlines
          </p>
        </div>

        {/* Sentiment Progress Bars */}
        <div className="space-y-2 text-xs font-semibold">
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Positive News</span>
              <span className="text-emerald-400">{summary.positive_percent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${summary.positive_percent}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Neutral News</span>
              <span className="text-slate-400">{summary.neutral_percent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div className="bg-slate-400 h-2 rounded-full" style={{ width: `${summary.neutral_percent}%` }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Negative News</span>
              <span className="text-rose-400">{summary.negative_percent}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div className="bg-rose-500 h-2 rounded-full" style={{ width: `${summary.negative_percent}%` }} />
            </div>
          </div>
        </div>

        {/* Sentiment Donut Chart */}
        <div className="w-full">
          <Plot
            data={[
              {
                type: 'pie',
                labels: ['Positive', 'Neutral', 'Negative'],
                values: [summary.positive_percent || 0, summary.neutral_percent || 0, summary.negative_percent || 0],
                hole: 0.5,
                marker: { colors: ['#10b981', '#94a3b8', '#f43f5e'] },
                textinfo: 'percent'
              }
            ]}
            layout={{
              height: 140,
              margin: { l: 0, r: 0, t: 0, b: 0 },
              paper_bgcolor: 'transparent',
              plot_bgcolor: 'transparent',
              showlegend: false
            }}
            config={{ responsive: true, displaylogo: false }}
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>

      {/* News Feed Cards */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-slate-200">Latest Financial Headlines</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {articles.map((item, index) => (
            <div
              key={index}
              className="glass-card glass-card-hover p-4 rounded-2xl border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold text-slate-400">{item.publisher}</span>
                  {getSentimentBadge(item.sentiment)}
                </div>
                <h5 className="text-sm font-bold text-slate-100 leading-snug line-clamp-2 mb-2">
                  {item.title}
                </h5>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-800/60 mt-2">
                <span>{item.date}</span>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-cyan-400 font-semibold hover:underline"
                >
                  <span>Read Article</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
