import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getMarketOverview = async () => {
  const res = await api.get('/market/overview');
  return res.data;
};

export const getGainersLosers = async () => {
  const res = await api.get('/market/gainers-losers');
  return res.data;
};

export const getStockAnalysis = async (symbol = 'AAPL', period = '1y') => {
  const res = await api.get('/stock/analysis', {
    params: { symbol, period }
  });
  return res.data;
};

export const getModelComparison = async (symbol = 'AAPL', period = '1y') => {
  const res = await api.get('/predict/compare', {
    params: { symbol, period }
  });
  return res.data;
};

export const getStockForecast = async (symbol = 'AAPL', period = '1y', horizon = '1w', model_name = 'XGBoost') => {
  const res = await api.get('/predict/forecast', {
    params: { symbol, period, horizon, model_name }
  });
  return res.data;
};

export const getPortfolio = async () => {
  const res = await api.get('/portfolio/');
  return res.data;
};

export const addPortfolioItem = async (ticker, quantity, buy_price) => {
  const res = await api.post('/portfolio/add', { ticker, quantity, buy_price });
  return res.data;
};

export const deletePortfolioItem = async (itemId) => {
  const res = await api.delete(`/portfolio/${itemId}`);
  return res.data;
};

export const getStockNews = async (symbol = 'AAPL') => {
  const res = await api.get(`/news/${symbol}`);
  return res.data;
};

export const getExportUrl = (type, symbol = 'AAPL', period = '1y') => {
  return `${API_BASE}/export/${type}?symbol=${symbol}&period=${period}`;
};

export default api;
