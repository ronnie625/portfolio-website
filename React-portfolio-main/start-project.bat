@echo off
echo Starting Portfolio Project...
echo.

REM Set environment variables
set CRYPTOGRAPHY_OPENSSL_NO_LEGACY=1

REM Check if MongoDB is running (optional check)
echo Skipping MongoDB check...
REM MongoDB check commented out - uncomment if needed
REM tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
REM if %ERRORLEVEL% neq 0 (
REM     echo MongoDB is not running. Please start MongoDB first.
REM     echo.
REM     echo To start MongoDB:
REM     echo 1. Open MongoDB Compass or run mongod service
REM     echo 2. Or run: "C:\Program Files\MongoDB\Server\[version]\bin\mongod.exe"
REM     echo.
REM     pause
REM     exit /b 1
REM )

echo Proceeding without MongoDB check...
echo.

REM Start Backend Server
echo Starting Backend Server...
cd /d "%~dp0backend"
start "Backend Server" cmd /k "set CRYPTOGRAPHY_OPENSSL_NO_LEGACY=1 && python -m uvicorn server:app --reload --port 8001"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start Frontend Server
echo Starting Frontend Server...
cd /d "%~dp0frontend"
start "Frontend Server" cmd /k "npm start"

echo.
echo ========================================
echo Portfolio Project is starting up...
echo.
echo Backend will run on: http://localhost:8001
echo Frontend will run on: http://localhost:3000
echo API Documentation: http://localhost:8001/docs
echo.
echo Two command windows will open for each server.
echo Close them to stop the servers.
echo ========================================
echo.
echo Opening portfolio in browser...
timeout /t 5 /nobreak >nul
start http://localhost:3000

echo Done! Your portfolio is now running.
pause
