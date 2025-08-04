@echo off
echo Installing dependencies for Frontend...
cd Frontend
npm install
echo.
echo Installing dependencies for Admin...
cd ../Admin/saugat
npm install
echo.
echo All dependencies installed successfully!
pause