@echo off
echo Starting Backend Server...
start cmd /k "cd Backend && npm run server"
echo.
echo Starting Frontend Server...
start cmd /k "cd Frontend && npm run dev"
echo.
echo Starting Admin Server...
start cmd /k "cd Admin/saugat && npm run dev"
echo.
echo All servers started successfully!
echo.
echo Backend: http://localhost:5005
echo Frontend: http://localhost:5173
echo Admin: http://localhost:5174
echo.
echo Press any key to close this window...
pause > nul