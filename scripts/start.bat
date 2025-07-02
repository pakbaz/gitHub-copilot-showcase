@echo off
REM Startup script for Cooking Blog Docker setup (Windows)

setlocal

echo 🍳 Starting Cooking Blog setup...

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not running. Please start Docker and try again.
    exit /b 1
)

REM Check if Docker Compose is available
docker-compose version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose and try again.
    exit /b 1
)

echo ✅ Docker is running

goto :%1 2>nul || goto :help

:setup_env
echo 📝 Setting up environment files...

REM Server environment
if not exist server\.env (
    copy server\.env.example server\.env >nul
    echo ✅ Created server/.env from template
)

REM Client environment
if not exist client\.env (
    copy client\.env.example client\.env >nul
    echo ✅ Created client/.env from template
)
goto :eof

:dev
echo 🚀 Starting development environment...
call :setup_env
docker-compose -f docker-compose.dev.yml up --build
goto :eof

:prod
echo 🚀 Starting production environment...
call :setup_env
docker-compose -f docker-compose.prod.yml up --build
goto :eof

:init
echo 🗄️ Initializing database...
docker-compose up postgres -d
echo ⏳ Waiting for database to be ready...
timeout /t 15 /nobreak >nul
docker-compose exec server npx prisma db push
docker-compose exec server npm run db:seed
echo ✅ Database initialized successfully
goto :eof

:clean
echo 🧹 Cleaning up Docker resources...
docker-compose -f docker-compose.dev.yml down -v 2>nul
docker-compose -f docker-compose.prod.yml down -v 2>nul
docker-compose down -v 2>nul
docker system prune -f
echo ✅ Cleanup complete
goto :eof

:logs
docker-compose logs -f
goto :eof

:help
echo Cooking Blog Docker Setup Script (Windows)
echo.
echo Usage: start.bat [COMMAND]
echo.
echo Commands:
echo   dev      Start development environment
echo   prod     Start production environment
echo   init     Initialize database only
echo   clean    Clean up all Docker resources
echo   logs     Show logs from all services
echo   help     Show this help message
echo.
echo Examples:
echo   start.bat dev       # Start development with hot reload
echo   start.bat prod      # Start production environment
echo   start.bat clean     # Clean up everything
goto :eof
