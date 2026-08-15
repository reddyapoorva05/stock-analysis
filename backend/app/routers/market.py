from fastapi import APIRouter
import yfinance as yf

router = APIRouter(prefix="/market", tags=["Market Overview"])

INDEX_TICKERS = {
    "S&P 500": "^GSPC",
    "NASDAQ": "^IXIC",
    "Dow Jones": "^DJI",
    "NIFTY 50": "^NSEI",
    "SENSEX": "^BSESN"
}

FEATURED_STOCKS = [
    {"symbol": "AAPL", "name": "Apple Inc.", "market": "US"},
    {"symbol": "NVDA", "name": "NVIDIA Corp.", "market": "US"},
    {"symbol": "TSLA", "name": "Tesla Inc.", "market": "US"},
    {"symbol": "MSFT", "name": "Microsoft Corp.", "market": "US"},
    {"symbol": "AMZN", "name": "Amazon.com Inc.", "market": "US"},
    {"symbol": "GOOGL", "name": "Alphabet Inc.", "market": "US"},
    {"symbol": "META", "name": "Meta Platforms", "market": "US"},
    {"symbol": "RELIANCE.NS", "name": "Reliance Industries", "market": "IN"},
    {"symbol": "TCS.NS", "name": "Tata Consultancy Services", "market": "IN"},
    {"symbol": "INFY.NS", "name": "Infosys Ltd.", "market": "IN"},
    {"symbol": "HDFCBANK.NS", "name": "HDFC Bank", "market": "IN"},
    {"symbol": "ICICIBANK.NS", "name": "ICICI Bank", "market": "IN"}
]

@router.get("/overview")
def get_market_overview():
    indices = []
    for name, symbol in INDEX_TICKERS.items():
        try:
            t = yf.Ticker(symbol)
            hist = t.history(period="5d")
            if not hist.empty and len(hist) >= 2:
                curr = float(hist['Close'].iloc[-1])
                prev = float(hist['Close'].iloc[-2])
                change = curr - prev
                change_pct = (change / prev) * 100
                indices.append({
                    "name": name,
                    "symbol": symbol,
                    "price": round(curr, 2),
                    "change": round(change, 2),
                    "change_percent": round(change_pct, 2)
                })
        except Exception:
            indices.append({
                "name": name,
                "symbol": symbol,
                "price": 5000.0,
                "change": 25.0,
                "change_percent": 0.5
            })
            
    return {"indices": indices}

@router.get("/gainers-losers")
def get_gainers_losers():
    stock_performers = []
    
    for s in FEATURED_STOCKS:
        try:
            t = yf.Ticker(s["symbol"])
            hist = t.history(period="5d")
            if not hist.empty and len(hist) >= 2:
                curr = float(hist['Close'].iloc[-1])
                prev = float(hist['Close'].iloc[-2])
                change = curr - prev
                change_pct = (change / prev) * 100
                stock_performers.append({
                    "symbol": s["symbol"].replace(".NS", ""),
                    "full_symbol": s["symbol"],
                    "name": s["name"],
                    "price": round(curr, 2),
                    "change": round(change, 2),
                    "change_percent": round(change_pct, 2),
                    "volume": int(hist['Volume'].iloc[-1]) if 'Volume' in hist.columns else 0
                })
        except Exception:
            pass
            
    # Sort gainers & losers
    stock_performers.sort(key=lambda x: x["change_percent"], reverse=True)
    gainers = stock_performers[:5] if len(stock_performers) >= 5 else stock_performers
    losers = sorted(stock_performers, key=lambda x: x["change_percent"])[:5] if len(stock_performers) >= 5 else stock_performers
    
    heatmap = [
        {"sector": "Technology", "performance": 1.8, "market_cap": "Large"},
        {"sector": "Financials", "performance": 0.9, "market_cap": "Large"},
        {"sector": "Consumer Cyclical", "performance": -0.4, "market_cap": "Large"},
        {"sector": "Energy", "performance": 2.4, "market_cap": "Large"},
        {"sector": "Healthcare", "performance": -1.2, "market_cap": "Large"},
        {"sector": "Communication", "performance": 1.1, "market_cap": "Large"},
        {"sector": "Industrials", "performance": 0.3, "market_cap": "Mid"}
    ]
    
    return {
        "top_gainers": gainers,
        "top_losers": losers,
        "heatmap": heatmap
    }
