@echo off
echo Setting up Restaurant Reservation System...

echo.
echo Step 1: Installing Backend Dependencies...
cd Backend
npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo.
echo Step 2: Setting up Database...
echo Please make sure you have MySQL installed and running
echo Create a database named 'restaurant_db' in MySQL
echo You can do this by running: CREATE DATABASE restaurant_db;
echo.
echo Press any key to continue after creating the database...
pause

echo.
echo Step 3: Initializing Database with Sample Data...
node init-db.js
if %errorlevel% neq 0 (
    echo Error initializing database
    pause
    exit /b 1
)

echo.
echo Step 4: Installing Frontend Dependencies...
cd ../Frontend
npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

echo.
echo Step 5: Installing Admin Dependencies...
cd ../Admin/saugat
npm install
if %errorlevel% neq 0 (
    echo Error installing admin dependencies
    pause
    exit /b 1
)

echo.
echo Setup completed successfully!
echo.
echo To start all services, run: start-all.bat
echo.
pause 