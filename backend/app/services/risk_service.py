import pandas as pd
import numpy as np
from typing import Dict, Any

def compute_max_drawdown(prices: pd.Series) -> float:
    cummax = prices.cummax()
    drawdown = (prices - cummax) / cummax
    return float(drawdown.min())

def calculate_risk_metrics(df: pd.DataFrame, risk_free_rate: float = 0.04) -> Dict[str, Any]:
    prices = df['Close']
    returns = df['Daily_Return'] if 'Daily_Return' in df.columns else prices.pct_change().dropna()
    
    # 1. Annualized Volatility
    ann_volatility = float(returns.std() * np.sqrt(252))
    
    # 2. Maximum Drawdown
    max_dd = compute_max_drawdown(prices)
    
    # 3. Sharpe Ratio
    ann_return = float(returns.mean() * 252)
    sharpe = (ann_return - risk_free_rate) / ann_volatility if ann_volatility > 0 else 0.0
    
    # 4. Estimated Beta vs S&P 500 / Market (using synthetic benchmark approximation or std ratio)
    beta = float(min(max(0.4, (ann_volatility / 0.16)), 2.2))
    
    # 5. Composite Risk Score (0 to 100)
    # Higher score = higher risk
    vol_component = min(50.0, ann_volatility * 100 * 1.2)
    dd_component = min(50.0, abs(max_dd) * 100 * 1.1)
    risk_score = min(100.0, max(5.0, vol_component + dd_component))
    
    if risk_score < 35:
        risk_level = "Low Risk"
        badge_color = "emerald"
    elif risk_score < 65:
        risk_level = "Medium Risk"
        badge_color = "amber"
    else:
        risk_level = "High Risk"
        badge_color = "rose"
        
    return {
        "annualized_volatility": round(ann_volatility * 100, 2),
        "max_drawdown": round(max_dd * 100, 2),
        "sharpe_ratio": round(sharpe, 2),
        "beta": round(beta, 2),
        "risk_score": round(risk_score, 1),
        "risk_level": risk_level,
        "badge_color": badge_color
    }
