@echo off
echo Setting up Newsletter App with SQLite...
echo.

echo Stopping any running backend processes...
taskkill /f /im node.exe 2>nul

echo Installing SQLite dependencies...
npm install sqlite3

echo Creating .env file with SQLite configuration...
echo # Database Configuration - SQLite > .env
echo POSTGRES_HOST=localhost >> .env
echo POSTGRES_PORT=5432 >> .env
echo POSTGRES_USER=sqlite >> .env
echo POSTGRES_PASSWORD=sqlite >> .env
echo POSTGRES_DB=newsletter_db >> .env
echo. >> .env
echo # Use SQLite instead of PostgreSQL >> .env
echo DB_TYPE=sqlite >> .env
echo SQLITE_DATABASE=./newsletter.db >> .env
echo. >> .env
echo # JWT Configuration >> .env
echo JWT_SECRET=your-super-secret-jwt-key-change-this-in-production >> .env
echo JWT_EXPIRES_IN=24h >> .env
echo. >> .env
echo # Email Configuration (Optional for testing) >> .env
echo SMTP_HOST=smtp.gmail.com >> .env
echo SMTP_PORT=587 >> .env
echo SMTP_USER=your-email@gmail.com >> .env
echo SMTP_PASSWORD=your-app-password >> .env
echo. >> .env
echo # Application Configuration >> .env
echo PORT=8000 >> .env
echo NODE_ENV=development >> .env

echo.
echo Setup complete! You can now start the backend with:
echo npm run start:dev
echo.
echo The frontend should connect to: http://localhost:8000/api
echo.
pause
