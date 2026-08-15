import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import StockAnalysis from './pages/StockAnalysis';
import Prediction from './pages/Prediction';
import Portfolio from './pages/Portfolio';
import News from './pages/News';
import About from './pages/About';
import { getExportUrl } from './services/api';

const AppContent = () => {
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [period, setPeriod] = useState('1y');
  const navigate = useNavigate();

  const handleSelectStock = (symbol) => {
    setSelectedStock(symbol);
    navigate('/analysis');
  };

  const handleExport = (type) => {
    const url = getExportUrl(type, selectedStock, period);
    window.open(url, '_blank');
  };

  return (
    <div className="flex min-h-screen bg-[#090d16] text-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          selectedStock={selectedStock}
          onSelectStock={handleSelectStock}
          period={period}
          onSelectPeriod={setPeriod}
          onExport={handleExport}
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Home onSelectStock={handleSelectStock} />} />
            <Route
              path="/analysis"
              element={<StockAnalysis selectedStock={selectedStock} period={period} />}
            />
            <Route
              path="/prediction"
              element={<Prediction selectedStock={selectedStock} period={period} />}
            />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/news" element={<News selectedStock={selectedStock} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
