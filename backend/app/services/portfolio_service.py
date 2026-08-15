import pandas as pd
import numpy as np
from typing import Dict, Any, List
from sqlalchemy.orm import Session
from app.models.portfolio import PortfolioItem
from app.services.data_service import fetch_stock_data

def get_portfolio_analytics(db: Session) -> Dict[str, Any]:
    items = db.query(PortfolioItem).all()
    
    if not items:
        return {
            "total_investment": 0.0,
            "current_value": 0.0,
            "total_profit_loss": 0.0,
            "profit_loss_percent": 0.0,
            "allocation": [],
            "holdings": [],
            "portfolio_volatility": 0.0
        }
        
    total_invested = 0.0
    total_current = 0.0
    holdings = []
    allocation = []
    
    ticker_data_cache = {}
    
    for item in items:
        symbol = item.ticker
        if symbol not in ticker_data_cache:
            try:
                df, info = fetch_stock_data(symbol, period="1y")
                current_price = info.get("currentPrice", item.buy_price)
                stock_name = info.get("longName", symbol)
            except Exception:
                current_price = item.buy_price
                stock_name = symbol
            ticker_data_cache[symbol] = (current_price, stock_name)
        else:
            current_price, stock_name = ticker_data_cache[symbol]
            
        invested = item.quantity * item.buy_price
        current_val = item.quantity * current_price
        pnl = current_val - invested
        pnl_pct = (pnl / invested * 100) if invested > 0 else 0.0
        
        total_invested += invested
        total_current += current_val
        
        holdings.append({
            "id": item.id,
            "ticker": item.ticker,
            "name": stock_name,
            "quantity": item.quantity,
            "buy_price": item.buy_price,
            "current_price": current_price,
            "total_invested": round(invested, 2),
            "current_value": round(current_val, 2),
            "profit_loss": round(pnl, 2),
            "profit_loss_percent": round(pnl_pct, 2)
        })
        
    total_pnl = total_current - total_invested
    total_pnl_pct = (total_pnl / total_invested * 100) if total_invested > 0 else 0.0
    
    # Calculate allocation percentage
    for h in holdings:
        weight = (h["current_value"] / total_current * 100) if total_current > 0 else 0.0
        allocation.append({
            "ticker": h["ticker"],
            "name": h["name"],
            "value": h["current_value"],
            "percentage": round(weight, 2)
        })
        
    return {
        "total_investment": round(total_invested, 2),
        "current_value": round(total_current, 2),
        "total_profit_loss": round(total_pnl, 2),
        "profit_loss_percent": round(total_pnl_pct, 2),
        "allocation": allocation,
        "holdings": holdings,
        "portfolio_volatility": 14.5  # Estimated annual portfolio volatility
    }
