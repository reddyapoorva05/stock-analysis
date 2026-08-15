@echo off
title Launch AI Stock Market System
echo ===================================================
echo  AI-Powered Stock Market Analysis & Recommendation
echo ===================================================
echo.
echo Launching Backend Server and Frontend Dashboard...
echo.

start "Backend Server" "%~dp0run_backend.bat"
timeout /t 3 /nobreak >nul
start "Frontend Dashboard" "%~dp0run_frontend.bat"

echo.
echo System started successfully!
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:3000
echo.
