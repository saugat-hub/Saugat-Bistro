@echo off
echo Testing Restaurant Reservation System Connections...
echo.

echo Installing axios for testing...
npm install axios

echo.
echo Running connection tests...
node test-connection.js

echo.
echo Test completed!
pause 