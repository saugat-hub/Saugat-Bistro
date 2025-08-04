@echo off
echo Starting Restaurant Reservation System...

echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd Backend && npm start"

timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend...
start "Frontend" cmd /k "cd Frontend && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo Starting Admin Panel...
start "Admin Panel" cmd /k "cd Admin/saugat && npm run dev"

echo.
echo All services are starting...
echo Backend: http://localhost:5005
echo Frontend: http://localhost:5173
echo Admin: http://localhost:5174
echo.
echo Please wait a few moments for all services to start up...
echo.
pause 