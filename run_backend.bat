@echo off
title AI Stock Analysis - Backend Server
cd /d "%~dp0backend"
echo Starting FastAPI Backend Server on http://localhost:8000 ...
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
pause
