import os

class Settings:
    PROJECT_NAME: str = "AI-Powered Stock Market Analysis, Forecasting, and Investment Recommendation System"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./stock_app.db")

settings = Settings()
