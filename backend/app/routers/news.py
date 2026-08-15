from fastapi import APIRouter, HTTPException
from app.services.news_service import get_stock_news

router = APIRouter(prefix="/news", tags=["Financial News"])

@router.get("/{symbol}")
def fetch_news(symbol: str):
    try:
        return get_stock_news(symbol)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
