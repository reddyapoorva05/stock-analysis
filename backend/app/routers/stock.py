from fastapi import APIRouter, HTTPException, Query
from app.services.data_service import fetch_stock_data
from app.services.feature_engineering import generate_features
from app.services.risk_service import calculate_risk_metrics
import pandas as pd
import numpy as np

router = APIRouter(prefix="/stock", tags=["Stock Analysis"])

@router.get("/analysis")
def get_stock_analysis(symbol: str = Query("AAPL"), period: str = Query("1y")):
    try:
        df_raw, info = fetch_stock_data(symbol, period)
        df_featured = generate_features(df_raw)
        risk_metrics = calculate_risk_metrics(df_featured)
        
        # Format dates for JSON
        df_featured['Date_Str'] = pd.to_datetime(df_featured['Date']).dt.strftime('%Y-%m-%d')
        
        # Prepare charts data payload
        records = df_featured.replace({np.nan: None}).to_dict(orient="records")
        
        # Compute Daily Return Histogram Bins
        returns = df_featured['Daily_Return'].dropna() * 100
        hist_counts, hist_bins = np.histogram(returns, bins=20)
        
        # Monthly and Yearly Return Graphs
        df_featured['Year'] = pd.to_datetime(df_featured['Date']).dt.year
        df_featured['YearMonth'] = pd.to_datetime(df_featured['Date']).dt.strftime('%Y-%m')
        
        monthly_returns = df_featured.groupby('YearMonth')['Daily_Return'].sum() * 100
        yearly_returns = df_featured.groupby('Year')['Daily_Return'].sum() * 100
        
        # Correlation matrix
        corr_cols = ['Close', 'Volume', 'Daily_Return', 'RSI', 'MACD', 'Volatility', 'MA20']
        corr_matrix = df_featured[corr_cols].corr().round(3).to_dict()
        
        return {
            "info": info,
            "data": records,
            "risk": risk_metrics,
            "analytics": {
                "return_histogram": {
                    "counts": hist_counts.tolist(),
                    "bin_edges": [round(b, 2) for b in hist_bins.tolist()]
                },
                "monthly_returns": {
                    "labels": monthly_returns.index.tolist(),
                    "values": [round(v, 2) for v in monthly_returns.values.tolist()]
                },
                "yearly_returns": {
                    "labels": [str(l) for l in yearly_returns.index.tolist()],
                    "values": [round(v, 2) for v in yearly_returns.values.tolist()]
                },
                "correlation_matrix": corr_matrix
            }
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
