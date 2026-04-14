@echo off
echo ========================================
echo  Productivity Tracker - Quick Setup
echo ========================================
echo.

echo [1/4] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js: OK

echo.
echo [2/4] Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo [3/4] Checking MongoDB...
mongo --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: MongoDB not found locally.
    echo Please either:
    echo   1. Install MongoDB locally, or
    echo   2. Use MongoDB Atlas and update backend\.env
    echo.
)

echo.
echo [4/4] Setup complete!
echo.
echo ========================================
echo  Next Steps:
echo ========================================
echo 1. Update backend\.env with your MongoDB connection
echo 2. Run 'npm start' in the backend folder
echo 3. Load extension in Chrome (see SETUP.md)
echo 4. Create icons (see extension\icons\README.md)
echo.
echo For detailed instructions, see README.md
echo ========================================
pause
