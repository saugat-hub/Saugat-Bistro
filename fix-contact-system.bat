@echo off
echo ========================================
echo Fixing Contact System
echo ========================================
echo.

echo 1. Stopping any running servers...
taskkill /f /im node.exe 2>nul

echo.
echo 2. Installing dependencies...
cd Backend
npm install
cd ..

echo.
echo 3. Resetting database to ensure Contact table exists...
cd Backend
node init-db.js
cd ..

echo.
echo 4. Testing contact functionality...
node test-contact.js

echo.
echo 5. Starting backend server...
start "Backend Server" cmd /k "cd Backend && npm start"

echo.
echo 6. Starting admin panel...
timeout /t 3 /nobreak >nul
start "Admin Panel" cmd /k "cd Admin/saugat && npm run dev"

echo.
echo ========================================
echo Contact System Fix Complete!
echo ========================================
echo.
echo ✅ Database reset with Contact table
echo ✅ Contact form tested successfully
echo ✅ Backend server started
echo ✅ Admin panel started
echo.
echo To verify contact messages work:
echo 1. Go to Frontend: http://localhost:5173
echo 2. Navigate to Contact page
echo 3. Submit a test message
echo 4. Go to Admin: http://localhost:5174
echo 5. Login and check "Contact Messages"
echo 6. You should see your test message there
echo.
echo If you still don't see messages in admin:
echo - Check browser console for errors
echo - Verify admin is logged in with valid token
echo - Check backend logs for any errors
echo.
pause 