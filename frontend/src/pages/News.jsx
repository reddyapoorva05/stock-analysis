import React, { useState, useEffect } from 'react';
import { getStockNews } from '../services/api';
import NewsCard from '../components/NewsCard';

const News = ({ selectedStock }) => {
  const [newsData, setNewsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const data = await getStockNews(selectedStock);
        setNewsData(data);
      } catch (err) {
        console.error("Failed to load stock news:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, [selectedStock]);

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-400 rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-slate-400">Fetching Financial News & Running Sentiment Analysis for {selectedStock}...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-black text-slate-100">Financial News & Sentiment Analysis</h1>
        <p className="text-xs text-slate-400 mt-1">
          VADER Natural Language Processing (NLP) sentiment scoring on real-time news headlines for <span className="text-cyan-400 font-bold">{selectedStock}</span>.
        </p>
      </div>

      <NewsCard newsData={newsData} symbol={selectedStock} />
    </div>
  );
};

export default News;
