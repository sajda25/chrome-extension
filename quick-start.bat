@echo off
echo ========================================
echo   Productivity Tracker Quick Start
echo ========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

:: Check if MongoDB is running
echo Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo [OK] MongoDB is running
) else (
    echo [WARNING] MongoDB doesn't appear to be running
    echo Please start MongoDB manually or install MongoDB Community Edition
    echo.
)

:: Navigate to backend directory
cd backend

:: Check if node_modules exists
if not exist "node_modules\" (
    echo Installing backend dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo [OK] Dependencies installed
) else (
    echo [OK] Dependencies already installed
)

:: Check if .env file exists
if not exist ".env" (
    echo.
    echo [WARNING] .env file not found!
    echo Creating .env from template...
    (
        echo PORT=5000
        echo MONGODB_URI=mongodb://localhost:27017/productivity-tracker
        echo JWT_SECRET=your-secret-key-change-this-in-production-use-random-string
    ) > .env
    echo [OK] .env file created
    echo.
    echo IMPORTANT: Update JWT_SECRET in .env with a secure random string!
    echo.
) else (
    echo [OK] .env file exists
)

:: Start the backend server
echo.
echo ========================================
echo   Starting Backend Server...
echo ========================================
echo.
echo Server will start on http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm start

pause
