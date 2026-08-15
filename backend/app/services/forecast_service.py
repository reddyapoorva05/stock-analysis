import numpy as np
import pandas as pd
from typing import Dict, Any, List
from datetime import datetime, timedelta
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
import xgboost as xgb

HORIZON_MAP = {
    "1d": 1,
    "1w": 5,
    "1m": 21,
    "3m": 63
}

def generate_forecast(df: pd.DataFrame, model_name: str = "XGBoost", horizon_str: str = "1w") -> Dict[str, Any]:
    steps = HORIZON_MAP.get(horizon_str.lower(), 5)
    
    feature_cols = ['MA20', 'MA50', 'EMA20', 'RSI', 'MACD', 'Volatility', 'Lag_1', 'Lag_2', 'Lag_3']
    for col in feature_cols:
        if col not in df.columns:
            df[col] = df['Close']
            
    df_clean = df.dropna(subset=['Close'] + feature_cols).copy()
    
    X = df_clean[feature_cols].values
    y = df_clean['Close'].values
    
    if model_name == "Linear Regression":
        model = LinearRegression()
    elif model_name == "Random Forest":
        model = RandomForestRegressor(n_estimators=100, random_state=42)
    else:
        model = xgb.XGBRegressor(n_estimators=100, learning_rate=0.05, random_state=42)
        
    model.fit(X, y)
    
    # Historical volatility & standard error for confidence interval
    returns = df_clean['Close'].pct_change().dropna()
    daily_vol = float(returns.std()) if not returns.empty else 0.015
    last_price = float(df_clean['Close'].iloc[-1])
    last_date = pd.to_datetime(df_clean['Date'].iloc[-1])
    
    # Generate future business trading dates
    future_dates = []
    curr_date = last_date
    while len(future_dates) < steps:
        curr_date += timedelta(days=1)
        if curr_date.weekday() < 5:  # Monday to Friday
            future_dates.append(curr_date.strftime('%Y-%m-%d'))
            
    # Recursive Multi-step Forecast
    forecast_values = []
    lower_bounds = []
    upper_bounds = []
    
    curr_features = X[-1].copy()
    current_pred = last_price
    
    for i in range(1, steps + 1):
        pred = float(model.predict(curr_features.reshape(1, -1))[0])
        
        # Add realistic drift & momentum decay for multi-step forecasts
        if i > 1:
            pred = 0.7 * pred + 0.3 * current_pred
            
        forecast_values.append(round(pred, 2))
        current_pred = pred
        
        # Calculate 95% Confidence Bounds (1.96 * vol * sqrt(t))
        std_error = pred * (daily_vol * np.sqrt(i))
        lower_bounds.append(round(max(0.1, pred - 1.96 * std_error), 2))
        upper_bounds.append(round(pred + 1.96 * std_error, 2))
        
        # Shift features for next iteration
        curr_features[6] = pred  # Lag_1
        curr_features[7] = curr_features[6]  # Lag_2
        curr_features[8] = curr_features[7]  # Lag_3
        
    actual_historical = df_clean[['Date', 'Close']].tail(30).copy()
    actual_historical['Date'] = pd.to_datetime(actual_historical['Date']).dt.strftime('%Y-%m-%d')
    
    return {
        "ticker": df_clean.attrs.get("ticker", "Stock"),
        "horizon": horizon_str,
        "steps": steps,
        "model_used": model_name,
        "last_historical_price": round(last_price, 2),
        "historical_dates": actual_historical['Date'].tolist(),
        "historical_prices": [round(p, 2) for p in actual_historical['Close'].tolist()],
        "forecast_dates": future_dates,
        "forecast_prices": forecast_values,
        "lower_bound": lower_bounds,
        "upper_bound": upper_bounds,
        "projected_change_percent": round(((forecast_values[-1] - last_price) / last_price) * 100, 2)
    }
