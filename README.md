# AI-Powered Stock Market Analysis, Forecasting, and Investment Recommendation System

A production-ready full-stack web application designed for a final-year B.E. Data Science project demonstration. The system performs automated data collection, quantitative feature engineering, traditional machine learning & deep learning sequence forecasting, natural language news sentiment scoring, financial risk management, AI investment signal generation, multi-asset portfolio analytics, and automated report exports.

---

## Architecture Overview

```text
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI Entrypoint & CORS Config
│   │   ├── database.py              # SQLite / SQLAlchemy Engine
│   │   ├── models/                  # Database ORM Schemas
│   │   ├── schemas/                 # Pydantic Request/Response Models
│   │   ├── services/
│   │   │   ├── data_service.py      # yfinance Ingestion & Ticker Normalization
│   │   │   ├── feature_engineering.py# Technical Indicators & Lags
│   │   │   ├── ml_service.py        # ML (LR, RF, XGB, DT) & DL (LSTM, GRU)
│   │   │   ├── forecast_service.py  # Multi-step Horizon & 95% Confidence Bounds
│   │   │   ├── recommendation_service.py # AI Investment Signal Synthesizer
│   │   │   ├── risk_service.py      # Volatility, Drawdown, Sharpe, Beta & Risk Score
│   │   │   ├── news_service.py      # News & VADER Sentiment Intensity Analysis
│   │   │   ├── portfolio_service.py # Portfolio P/L & Asset Allocation Engine
│   │   │   └── export_service.py    # ReportLab PDF, Excel & CSV Exporters
│   │   └── routers/                 # API Endpoint Definitions
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/              # Candlestick, Technical, Forecast & Table UI
│   │   ├── pages/                   # Home, StockAnalysis, Prediction, Portfolio, News, About
│   │   ├── services/                # Axios Client to FastAPI backend
│   │   ├── App.jsx                  # React Router & Core Layout
│   │   └── index.css                # Financial Dark Glassmorphism Styling
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Features

1. **Automated Data Acquisition & Cleaning**: Dynamically fetches historical price series via `yfinance`. Automatically cleans duplicate dates, sorts chronologically, forward/backward fills missing trading days, and resolves ticker symbols (US stocks & Indian NSE `.NS` tickers).
2. **Exploratory Technical Analysis (EDA)**: Interactive OHLC Candlestick charts with volume subchart and toggleable SMA 20, 50, 100 overlays. Interactive dashboards for RSI, MACD, Bollinger Bands, Daily Returns Frequency Histogram, Monthly Returns Graph, and Feature Correlation Heatmap.
3. **Machine Learning & Deep Learning**: Trains and evaluates 6 predictive architectures:
   - Linear Regression
   - Random Forest Regressor
   - XGBoost Regressor
   - Decision Tree Regressor
   - PyTorch LSTM (Long Short-Term Memory) Network
   - PyTorch GRU (Gated Recurrent Unit) Network
   Outputs RMSE, MAE, MAPE, and $R^2$ Score with an automatic optimal model badge.
4. **Multi-Horizon Forecasting**: Multi-step time series price predictions for Next Day (1D), Next Week (5D), Next Month (21D), and Next 3 Months (63D) accompanied by shaded 95% confidence intervals derived from historical volatility.
5. **AI Investment Recommendation**: Multi-factor quantitative engine evaluating RSI overbought/oversold levels, MACD crossovers, trend alignment (20 vs 50 SMA), volatility penalties, and forecast returns to output **Strong Buy**, **Buy**, **Hold**, **Sell**, or **Strong Sell** ratings with bulleted natural language rationale.
6. **Financial Risk Analysis**: Calculates Annualized Volatility, Maximum Drawdown (MDD), Sharpe Ratio, Beta vs benchmark index, and a composite 0-100 Risk Score categorized as Low, Medium, or High Risk.
7. **Portfolio Management**: Multi-asset position tracker supporting asset addition, removal, total investment calculation, current portfolio market value, profit/loss percentage, and asset allocation pie chart.
8. **Financial News & Sentiment Analysis**: Real-time ticker news feed integrated with VADER Natural Language Processing (NLP) to classify headlines as Positive, Neutral, or Negative and present percentage sentiment distribution charts.
9. **One-Click Report Exports**: Instant PDF report generation powered by ReportLab containing company metrics, technical indicators, risk analysis, and forecast tables, as well as raw dataset downloads in CSV and Excel formats.

---

## Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Plotly.js, Chart.js, Lucide Icons, Framer Motion.
- **Backend**: Python 3.14, FastAPI, Uvicorn, SQLite, SQLAlchemy, Pydantic.
- **Machine Learning / DL**: Scikit-Learn, XGBoost, PyTorch, NumPy, Pandas.
- **NLP**: VADER Sentiment Intensity Analyzer.
- **Exporting**: ReportLab (PDF), OpenPyXL (Excel).

---

## Quick Start Setup Instructions

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)

### 1. Backend Setup

```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

The FastAPI backend server will be running at `http://localhost:8000`.
Interactive API documentation is accessible at `http://localhost:8000/docs`.

### 2. Frontend Setup

In a separate terminal window:

```bash
cd frontend
npm install
npm run dev
```

The React frontend development server will be running at `http://localhost:3000`.

---

## Docker Deployment

To build and run the entire full-stack application using Docker Compose:

```bash
docker-compose up --build
```

Access the frontend dashboard at `http://localhost:3000` and backend API at `http://localhost:8000`.

---

## Database Schema (SQLite / PostgreSQL)

### `portfolio_items` Table
- `id` (Integer, Primary Key)
- `ticker` (String, Index, Not Null)
- `name` (String, Optional)
- `quantity` (Float, Not Null)
- `buy_price` (Float, Not Null)
- `purchase_date` (DateTime, Default UTC Now)

---

## API Documentation Summary

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/stock/analysis` | Fetch processed stock data, indicators, risk & EDA metrics |
| `GET` | `/api/predict/compare` | Train & evaluate ML/DL models (RMSE, MAE, MAPE, R²) |
| `GET` | `/api/predict/forecast` | Generate multi-step forecast & AI investment recommendation |
| `GET` | `/api/portfolio/` | Get portfolio analytics, holdings & asset allocation |
| `POST` | `/api/portfolio/add` | Add stock position to portfolio |
| `DELETE` | `/api/portfolio/{id}` | Delete portfolio item |
| `GET` | `/api/news/{symbol}` | Fetch stock news & VADER sentiment analysis |
| `GET` | `/api/export/pdf` | Download formatted PDF analysis report |
| `GET` | `/api/export/excel` | Download analysis spreadsheet in Excel format |
| `GET` | `/api/export/csv` | Download raw processed dataset in CSV format |
