from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from app.database import Base

class PortfolioItem(Base):
    __tablename__ = "portfolio_items"

    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String, index=True, nullable=False)
    name = Column(String, nullable=True)
    quantity = Column(Float, nullable=False, default=1.0)
    buy_price = Column(Float, nullable=False)
    purchase_date = Column(DateTime, default=datetime.utcnow)
