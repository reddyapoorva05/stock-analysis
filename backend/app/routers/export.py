from fastapi import APIRouter, HTTPException, Query, Response
from fastapi.responses import StreamingResponse
from app.services.data_service import fetch_stock_data
from app.services.feature_engineering import generate_features
from app.services.forecast_service import generate_forecast
from app.services.recommendation_service import generate_investment_recommendation
from app.services.risk_service import calculate_risk_metrics
from app.services.export_service import generate_csv_report, generate_excel_report, generate_pdf_report
import io

router = APIRouter(prefix="/export", tags=["Report Exporter"])

@router.get("/csv")
def export_csv(symbol: str = Query("AAPL"), period: str = Query("1y")):
    try:
        df_raw, info = fetch_stock_data(symbol, period)
        df_featured = generate_features(df_raw)
        csv_content = generate_csv_report(df_featured)
        
        return Response(
            content=csv_content,
            media_type="text/csv",
            headers={"Content-Disposition": f"attachment; filename={symbol}_stock_data.csv"}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/excel")
def export_excel(symbol: str = Query("AAPL"), period: str = Query("1y")):
    try:
        df_raw, info = fetch_stock_data(symbol, period)
        df_featured = generate_features(df_raw)
        excel_bytes = generate_excel_report(df_featured)
        
        return Response(
            content=excel_bytes,
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": f"attachment; filename={symbol}_analysis.xlsx"}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/pdf")
def export_pdf(symbol: str = Query("AAPL"), period: str = Query("1y")):
    try:
        df_raw, info = fetch_stock_data(symbol, period)
        df_featured = generate_features(df_raw)
        df_featured.attrs["ticker"] = info["symbol"]
        
        forecast_res = generate_forecast(df_featured, "XGBoost", "1w")
        rec_res = generate_investment_recommendation(df_featured, forecast_res["projected_change_percent"])
        risk_res = calculate_risk_metrics(df_featured)
        
        pdf_bytes = generate_pdf_report(symbol, info, risk_res, rec_res, forecast_res)
        
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename={symbol}_investment_report.pdf"}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
