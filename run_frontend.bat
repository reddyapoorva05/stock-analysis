@echo off
title AI Stock Analysis - Frontend Dashboard
cd /d "%~dp0frontend"
echo Starting React Vite Frontend Dashboard on http://localhost:3000 ...
npx vite --port 3000 --open
pause
