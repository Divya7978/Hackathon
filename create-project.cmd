@echo off
setlocal enabledelayedexpansion

REM Create main directory
if not exist ai-construction-system mkdir ai-construction-system
cd ai-construction-system

REM Create folder structure
if not exist frontend mkdir frontend
if not exist frontend\css mkdir frontend\css
if not exist frontend\js mkdir frontend\js
if not exist backend mkdir backend
if not exist uploads mkdir uploads

REM Create backend package.json
(
echo {
echo   "name": "construction-ai-backend",
echo   "version": "1.0.0",
echo   "type": "module",
echo   "main": "server.js",
echo   "scripts": {
echo     "start": "node server.js"
echo   },
echo   "dependencies": {
echo     "express": "^4.18.2",
echo     "cors": "^2.8.5"
echo   }
echo }
) > backend\package.json

REM Create backend server.js
(
echo import express from 'express'
echo import cors from 'cors'
echo.
echo const app = express(^)
echo const PORT = 5000
echo.
echo app.use(cors(^))
echo app.use(express.json(^))
echo.
echo app.get('/api/health', (req, res) =^> {
echo     res.json({ status: 'Server running', timestamp: new Date(^) })
echo })
echo.
echo app.listen(PORT, () =^> {
echo     console.log(`Backend running on http://localhost:${PORT}`^)
echo })
) > backend\server.js

REM Create backend .env
(
echo PORT=5000
echo NODE_ENV=development
) > backend\.env

REM Create frontend index.html (download separately)
echo Frontend files need to be created separately.
echo.
echo ===== SETUP COMPLETE =====
echo.
echo Next steps:
echo 1. Download frontend files (HTML, CSS, JS)
echo 2. Place them in frontend folder
echo 3. Open backend folder in terminal
echo 4. Run: npm install
echo 5. Run: npm start
echo 6. Open new terminal in frontend folder
echo 7. Run: python -m http.server 8000
echo 8. Open http://localhost:8000 in browser
echo.
pause