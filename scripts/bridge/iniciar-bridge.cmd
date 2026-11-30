@echo off
cd /d "%~dp0"
node --version >nul 2>&1
if errorlevel 1 (
  echo Instale Node.js 18 ou superior em https://nodejs.org
  pause
  exit /b 1
)
node newsroomate-bridge.js
pause
