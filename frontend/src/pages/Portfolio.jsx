import React, { useState, useEffect } from 'react';
import { getPortfolio, addPortfolioItem, deletePortfolioItem } from '../services/api';
import PortfolioTable from '../components/PortfolioTable';

const Portfolio = () => {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPortfolioData = async () => {
    try {
      setLoading(true);
      const res = await getPortfolio();
      setPortfolioData(res);
    } catch (err) {
      console.error("Failed to load portfolio:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  const handleAddItem = async (ticker, quantity, buyPrice) => {
    try {
      const updated = await addPortfolioItem(ticker, quantity, buyPrice);
      setPortfolioData(updated);
    } catch (err) {
      alert("Failed to add portfolio position: " + (err.response?.data?.detail || err.message));
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      const updated = await deletePortfolioItem(id);
      setPortfolioData(updated);
    } catch (err) {
      alert("Failed to delete item: " + (err.response?.data?.detail || err.message));
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-slate-400">Updating Portfolio Valuations & Risk Metrics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-black text-slate-100">Multi-Asset Portfolio Tracker & Analytics</h1>
        <p className="text-xs text-slate-400 mt-1">
          Track real-time valuations, total profit & loss, asset allocation distribution, and risk exposure.
        </p>
      </div>

      <PortfolioTable
        portfolioData={portfolioData}
        onAddItem={handleAddItem}
        onDeleteItem={handleDeleteItem}
      />
    </div>
  );
};

export default Portfolio;
