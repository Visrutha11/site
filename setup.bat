@echo off
REM E-Commerce Platform Setup Script for Windows

echo.
echo ========================================
echo   E-Commerce Platform Setup
echo ========================================
echo.

REM Check for Node.js
where /q node
if errorlevel 1 (
    echo ERROR: Node.js is not installed. Please install Node.js 18+
    pause
    exit /b 1
)

REM Check for Docker
where /q docker
if errorlevel 1 (
    echo ERROR: Docker is not installed. Please install Docker
    pause
    exit /b 1
)

REM Check for Docker Compose
where /q docker-compose
echo [OK] Prerequisites checked
echo.

REM Create .env files
echo Creating environment files...

if not exist "backend\.env" (
    copy backend\.env.example backend\.env
    echo [OK] Created backend\.env
)

if not exist "frontend\.env" (
    copy frontend\.env.example frontend\.env
    echo [OK] Created frontend\.env
)

echo.

REM Install dependencies
echo Installing dependencies...
echo.

echo Installing backend dependencies...
cd backend
call npm install
cd ..
echo [OK] Backend dependencies installed
echo.

echo Installing frontend dependencies...
cd frontend
call npm install
cd ..
echo [OK] Frontend dependencies installed
echo.

REM Start Docker
echo Starting Docker containers...
docker-compose up -d

echo [OK] Docker containers started
echo.

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Access points:
echo   Frontend: http://localhost:3000
echo   Backend API: http://localhost:5000
echo   MongoDB: localhost:27017
echo.
echo To view logs:
echo   docker-compose logs -f
echo.
echo To stop services:
echo   docker-compose down
echo.
pause
