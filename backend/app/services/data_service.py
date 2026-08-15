import yfinance as yf
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, Any, Tuple

INDIAN_TICKER_MAP = {
    "RELIANCE": "RELIANCE.NS",
    "TCS": "TCS.NS",
    "INFYS": "INFY.NS",
    "INFY": "INFY.NS",
    "HDFC": "HDFCBANK.NS",
    "HDFCBANK": "HDFCBANK.NS",
    "ICICI": "ICICIBANK.NS",
    "ICICIBANK": "ICICIBANK.NS",
    "SBI": "SBIN.NS",
    "SBIN": "SBIN.NS",
    "WIPRO": "WIPRO.NS",
    "TATAMOTORS": "TATAMOTORS.NS",
    "BHARTIARTL": "BHARTIARTL.NS",
    "ITC": "ITC.NS"
}

PERIOD_MAP = {
    "1m": "1mo",
    "3m": "3mo",
    "6m": "6mo",
    "1y": "1y",
    "5y": "5y",
    "max": "max"
}

def normalize_ticker(symbol: str) -> str:
    cleaned = symbol.strip().upper()
    if cleaned in INDIAN_TICKER_MAP:
        return INDIAN_TICKER_MAP[cleaned]
    return cleaned

def fetch_stock_data(symbol: str, period: str = "1y") -> Tuple[pd.DataFrame, Dict[str, Any]]:
    ticker_symbol = normalize_ticker(symbol)
    yf_period = PERIOD_MAP.get(period.lower(), "1y")
    
    ticker = yf.Ticker(ticker_symbol)
    df = ticker.history(period=yf_period)
    
    if df.empty:
        # Fallback to 1y search if empty
        df = ticker.history(period="1y")
    
    if df.empty:
        raise ValueError(f"No stock data found for symbol '{symbol}' (resolved as '{ticker_symbol}').")
    
    # Cleaning pipeline:
    # 1. Reset index and keep Date
    df = df.reset_index()
    if 'Date' in df.columns:
        df['Date'] = pd.to_datetime(df['Date']).dt.tz_localize(None)
    
    # 2. Drop duplicates
    df = df.drop_duplicates(subset=['Date'])
    
    # 3. Sort by date
    df = df.sort_values('Date').reset_index(drop=True)
    
    # 4. Handle missing trading days / forward fill missing values
    numeric_cols = ['Open', 'High', 'Low', 'Close', 'Volume']
    for col in numeric_cols:
        if col in df.columns:
            df[col] = df[col].ffill().bfill()
    
    # Fetch Info/Profile
    try:
        raw_info = ticker.info or {}
    except Exception:
        raw_info = {}
        
    info = {
        "symbol": ticker_symbol,
        "input_symbol": symbol.upper(),
        "longName": raw_info.get("longName") or raw_info.get("shortName") or ticker_symbol,
        "currency": raw_info.get("currency", "USD"),
        "sector": raw_info.get("sector", "N/A"),
        "industry": raw_info.get("industry", "N/A"),
        "ceo": raw_info.get("companyOfficers", [{}])[0].get("name", "N/A") if raw_info.get("companyOfficers") else "N/A",
        "marketCap": raw_info.get("marketCap", 0),
        "trailingPE": raw_info.get("trailingPE", 0.0),
        "dividendYield": raw_info.get("dividendYield", 0.0),
        "fiftyTwoWeekHigh": raw_info.get("fiftyTwoWeekHigh", float(df['High'].max()) if not df.empty else 0.0),
        "fiftyTwoWeekLow": raw_info.get("fiftyTwoWeekLow", float(df['Low'].min()) if not df.empty else 0.0),
        "currentPrice": float(df['Close'].iloc[-1]) if not df.empty else 0.0
    }
    
    return df, info
