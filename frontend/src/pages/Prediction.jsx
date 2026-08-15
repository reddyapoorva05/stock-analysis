import React, { useState, useEffect } from 'react';
import { getModelComparison, getStockForecast } from '../services/api';
import ModelComparisonTable from '../components/ModelComparisonTable';
import ForecastChart from '../components/ForecastChart';
import RecommendationCard from '../components/RecommendationCard';
import RiskGauge from '../components/RiskGauge';

const Prediction = ({ selectedStock, period }) => {
  const [horizon, setHorizon] = useState('1w');
  const [modelName, setModelName] = useState('XGBoost');
  const [comparisonData, setComparisonData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPredictionData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [comp, fore] = await Promise.all([
          getModelComparison(selectedStock, period),
          getStockForecast(selectedStock, period, horizon, modelName)
        ]);
        setComparisonData(comp);
        setForecastData(fore);
      } catch (err) {
        setError(err.response?.data?.detail || err.message || 'Failed to fetch predictions');
      } finally {
        setLoading(false);
      }
    };
    fetchPredictionData();
  }, [selectedStock, period, horizon, modelName]);

  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-4 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-slate-400">Training ML & Deep Learning Models for {selectedStock}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card p-6 rounded-2xl border border-rose-500/30 text-center space-y-3">
        <div className="text-rose-400 font-bold text-base">Error Training Prediction Models</div>
        <p className="text-xs text-slate-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-100">AI Machine Learning & Deep Learning Forecasting</h1>
        <p className="text-xs text-slate-400 mt-1">
          Predict price trajectories for <span className="text-cyan-400 font-bold">{selectedStock}</span> using XGBoost, Random Forest, PyTorch LSTM & GRU networks.
        </p>
      </div>

      {/* Model Comparison Table */}
      <ModelComparisonTable
        comparison={comparisonData?.model_comparison}
        bestModel={comparisonData?.best_model}
      />

      {/* Forecast Chart */}
      <ForecastChart
        forecast={forecastData?.forecast}
        horizon={horizon}
        onSelectHorizon={setHorizon}
        modelName={modelName}
        onSelectModel={setModelName}
      />

      {/* Recommendation and Risk Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecommendationCard recommendation={forecastData?.recommendation} />
        <RiskGauge risk={forecastData?.risk} />
      </div>
    </div>
  );
};

export default Prediction;
