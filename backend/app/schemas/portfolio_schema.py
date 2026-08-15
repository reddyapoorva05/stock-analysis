from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class PortfolioCreate(BaseModel):
    ticker: str
    quantity: float
    buy_price: float

class PortfolioResponse(BaseModel):
    id: int
    ticker: str
    quantity: float
    buy_price: float
    current_price: float
    total_invested: float
    current_value: float
    profit_loss: float
    profit_loss_percent: float

    class Config:
        from_attributes = True
