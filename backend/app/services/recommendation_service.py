import pandas as pd
import numpy as np
from typing import Dict, Any, List

def generate_investment_recommendation(df: pd.DataFrame, forecast_change_pct: float = 0.0) -> Dict[str, Any]:
    latest = df.iloc[-1]
    
    rsi = float(latest.get('RSI', 50))
    macd = float(latest.get('MACD', 0))
    macd_signal = float(latest.get('MACD_Signal', 0))
    volatility = float(latest.get('Volatility', 0.15))
    close = float(latest.get('Close', 100))
    ma20 = float(latest.get('MA20', close))
    ma50 = float(latest.get('MA50', close))
    ma100 = float(latest.get('MA100', close))
    
    # Calculate composite score from -100 to +100
    score = 0
    reasons = []
    
    # 1. RSI Factor
    if rsi < 30:
        score += 30
        reasons.append(f"RSI is oversold at {rsi:.1f}, indicating potential bullish reversal opportunity.")
    elif rsi > 70:
        score -= 30
        reasons.append(f"RSI is overbought at {rsi:.1f}, signaling elevated correction risk.")
    elif 45 <= rsi <= 60:
        score += 10
        reasons.append(f"RSI is balanced in healthy expansion zone ({rsi:.1f}).")
        
    # 2. MACD Factor
    if macd > macd_signal:
        score += 25
        reasons.append("MACD line crossed above Signal line, confirming positive momentum.")
    else:
        score -= 25
        reasons.append("MACD line is below Signal line, signaling downward pressure.")
        
    # 3. Moving Average Trend Alignment
    if close > ma20 > ma50:
        score += 25
        reasons.append("Bullish trend alignment: Price > 20 SMA > 50 SMA.")
    elif close < ma20 < ma50:
        score -= 25
        reasons.append("Bearish trend alignment: Price < 20 SMA < 50 SMA.")
    else:
        reasons.append("Consolidating trend between key moving averages.")
        
    # 4. Model Prediction Factor
    if forecast_change_pct > 3.0:
        score += 30
        reasons.append(f"Machine learning forecast projects +{forecast_change_pct:.2f}% price appreciation.")
    elif forecast_change_pct > 0.5:
        score += 15
        reasons.append(f"ML forecast indicates positive return (+{forecast_change_pct:.2f}%).")
    elif forecast_change_pct < -3.0:
        score -= 30
        reasons.append(f"ML forecast alerts potential decline of {forecast_change_pct:.2f}%.")
    elif forecast_change_pct < -0.5:
        score -= 15
        reasons.append(f"ML forecast projects slight pullback ({forecast_change_pct:.2f}%).")
        
    # 5. Volatility Penalty
    if volatility > 0.35:
        score -= 10
        reasons.append(f"High annualized volatility ({volatility*100:.1f}%) increases downside risk.")
        
    # Determine Rating Category
    if score >= 50:
        recommendation = "Strong Buy"
        badge_color = "emerald"
    elif score >= 20:
        recommendation = "Buy"
        badge_color = "green"
    elif score >= -20:
        recommendation = "Hold"
        badge_color = "amber"
    elif score >= -50:
        recommendation = "Sell"
        badge_color = "orange"
    else:
        recommendation = "Strong Sell"
        badge_color = "red"
        
    return {
        "recommendation": recommendation,
        "score": score,
        "badge_color": badge_color,
        "reasons": reasons,
        "technical_summary": {
            "rsi": round(rsi, 2),
            "macd": round(macd, 4),
            "macd_signal": round(macd_signal, 4),
            "volatility": round(volatility * 100, 2),
            "forecast_change": round(forecast_change_pct, 2)
        }
    }
