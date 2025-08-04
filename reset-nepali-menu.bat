@echo off
echo Resetting database with Nepali menu...
echo.

echo Stopping any running backend servers...
taskkill /f /im node.exe 2>nul

echo.
echo Resetting database...
cd Backend
node init-db.js

echo.
echo Database reset complete!
echo The comprehensive Nepali menu has been loaded with:
echo - 8 authentic Nepali food categories
echo - 40+ traditional Nepali dishes
echo - Prices in Nepali Rupees (NPR)
echo - Authentic Newari cuisine
echo - Street food favorites
echo.
echo You can now start the servers with: start-all.bat
pause 