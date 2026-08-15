from fastapi import APIRouter, HTTPException, Query
from app.services.data_service import fetch_stock_data
from app.services.feature_engineering import generate_features
from app.services.ml_service import train_and_evaluate_models
from app.services.forecast_service import generate_forecast
from app.services.recommendation_service import generate_investment_recommendation
from app.services.risk_service import calculate_risk_metrics

router = APIRouter(prefix="/predict", tags=["Prediction & Forecasting"])

@router.get("/compare")
def compare_prediction_models(symbol: str = Query("AAPL"), period: str = Query("1y")):
    try:
        df_raw, info = fetch_stock_data(symbol, period)
        df_featured = generate_features(df_raw)
        eval_result = train_and_evaluate_models(df_featured)
        return {
            "symbol": info["symbol"],
            "companyName": info["longName"],
            "model_comparison": eval_result["comparison"],
            "best_model": eval_result["best_model"],
            "test_dates": eval_result["test_dates"],
            "actual_values": eval_result["actual_values"],
            "predictions": eval_result["predictions"]
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/forecast")
def get_stock_forecast(
    symbol: str = Query("AAPL"),
    period: str = Query("1y"),
    horizon: str = Query("1w"),
    model_name: str = Query("XGBoost")
):
    try:
        df_raw, info = fetch_stock_data(symbol, period)
        df_featured = generate_features(df_raw)
        df_featured.attrs["ticker"] = info["symbol"]
        
        forecast_res = generate_forecast(df_featured, model_name, horizon)
        recommendation = generate_investment_recommendation(df_featured, forecast_res["projected_change_percent"])
        risk_metrics = calculate_risk_metrics(df_featured)
        
        return {
            "info": info,
            "forecast": forecast_res,
            "recommendation": recommendation,
            "risk": risk_metrics
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
