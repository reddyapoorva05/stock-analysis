from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class StockDataRequest(BaseModel):
    symbol: str
    period: Optional[str] = "1y"

class PredictRequest(BaseModel):
    symbol: str
    period: Optional[str] = "1y"
    horizon: Optional[str] = "1w"
    model_name: Optional[str] = "XGBoost"
