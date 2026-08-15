from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.portfolio import PortfolioItem
from app.schemas.portfolio_schema import PortfolioCreate
from app.services.portfolio_service import get_portfolio_analytics

router = APIRouter(prefix="/portfolio", tags=["Portfolio Management"])

@router.get("/")
def read_portfolio(db: Session = Depends(get_db)):
    return get_portfolio_analytics(db)

@router.post("/add")
def add_portfolio_item(item: PortfolioCreate, db: Session = Depends(get_db)):
    ticker_str = item.ticker.strip().upper()
    db_item = PortfolioItem(
        ticker=ticker_str,
        quantity=item.quantity,
        buy_price=item.buy_price
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return get_portfolio_analytics(db)

@router.delete("/{item_id}")
def delete_portfolio_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(PortfolioItem).filter(PortfolioItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Portfolio item not found")
    db.delete(db_item)
    db.commit()
    return get_portfolio_analytics(db)
