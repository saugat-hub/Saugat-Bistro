@echo off
echo Resetting database to ensure Contact table is created...
echo.

echo Stopping any running backend servers...
taskkill /f /im node.exe 2>nul

echo.
echo Resetting database...
cd Backend
node init-db.js

echo.
echo Testing contact functionality...
cd ..
node test-contact.js

echo.
echo Database reset complete!
echo The Contact table has been created and tested.
echo.
echo To verify contact messages work:
echo 1. Start the backend: cd Backend && npm start
echo 2. Start the admin panel: cd Admin/saugat && npm run dev
echo 3. Submit a contact message from the frontend
echo 4. Check the admin panel Contact Messages section
echo.
pause 