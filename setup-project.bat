@echo off
REM Create main directory
mkdir ai-construction-system
cd ai-construction-system

REM Create folder structure
mkdir frontend\css
mkdir frontend\js
mkdir backend
mkdir uploads

REM Create package.json in backend
(
echo {
echo   "name": "construction-ai-backend",
echo   "version": "1.0.0",
echo   "type": "module",
echo   "main": "server.js",
echo   "scripts": {
echo     "start": "node server.js",
echo     "dev": "node server.js"
echo   },
echo   "dependencies": {
echo     "express": "^4.18.2",
echo     "cors": "^2.8.5"
echo   }
echo }
) > backend\package.json

echo Project structure created successfully!
echo.
echo Next steps:
echo 1. Download all HTML, CSS, JS files and place them in their folders
echo 2. In backend folder, run: npm install
echo 3. Run: npm start
echo 4. In frontend folder, run: python -m http.server 8000
echo.
pause