@echo off
REM Retail Analytics App - Quick Setup Script for Windows

echo ==========================================
echo Retail Sales Forecasting Platform Setup
echo ==========================================

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    pause
    exit /b 1
)

REM Create virtual environment
echo.
echo Creating Python virtual environment...
python -m venv venv

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Install Python dependencies
echo.
echo Installing Python dependencies...
pip install -r requirements.txt

REM Setup frontend
echo.
echo Setting up frontend...
cd frontend
echo Installing npm dependencies...
call npm install
cd ..

echo.
echo ==========================================
echo Setup Complete!
echo ==========================================
echo.
echo To run the application:
echo.
echo Terminal 1 (Backend):
echo   venv\Scripts\activate.bat
echo   cd backend
echo   python main.py
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm run dev
echo.
echo Then open http://localhost:5173 in your browser
echo.
pause
