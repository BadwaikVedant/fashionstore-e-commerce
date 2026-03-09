@echo off
echo ========================================
echo    FashionStore Professional Startup
echo ========================================
echo.

echo Checking prerequisites...
echo.

:: Set up environment paths
set "JAVA_HOME=C:\Program Files\Java\jdk-17"
set "PATH=%PATH%;C:\Program Files\Java\jdk-17\bin;C:\Program Files\Apache\apache-maven-3.9.11\bin;C:\Program Files\nodejs"

:: Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found! Please install Node.js first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)
echo [OK] Node.js found

:: Check Java
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Java not found! Please install Java JDK first.
    echo Download from: https://www.oracle.com/java/technologies/downloads/
    pause
    exit /b 1
)
echo [OK] Java found

:: Check Maven (set JAVA_HOME first)
set "JAVA_HOME=C:\Program Files\Java\jdk-17"
"C:\Program Files\Apache\apache-maven-3.9.11\bin\mvn.cmd" --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Maven not found! Please install Apache Maven first.
    echo Download from: https://maven.apache.org/download.cgi
    pause
    exit /b 1
)
echo [OK] Maven found

echo.
echo All prerequisites found! Starting project...
echo.

:: Start Backend
echo ========================================
echo Starting Backend (Spring Boot)...
echo ========================================
start "FashionStore Backend" cmd /k "cd /d "%~dp0backend" && set "JAVA_HOME=C:\Program Files\Java\jdk-17" && set "PATH=%PATH%;C:\Program Files\Java\jdk-17\bin;C:\Program Files\Apache\apache-maven-3.9.11\bin" && "C:\Program Files\Apache\apache-maven-3.9.11\bin\mvn.cmd" spring-boot:run"

:: Wait a bit for backend to start
echo Waiting for backend to initialize...
timeout /t 10 /nobreak >nul

:: Install Frontend Dependencies (if needed)
echo.
echo ========================================
echo Installing Frontend Dependencies...
echo ========================================
cd /d "%~dp0frontend"
if not exist "node_modules" (
    echo Installing npm packages...
    npm install
) else (
    echo Dependencies already installed.
)

:: Start Frontend
echo.
echo ========================================
echo Starting Frontend (React)...
echo ========================================
start "FashionStore Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo ========================================
echo Project Started Successfully!
echo ========================================
echo.
echo Services:
echo - Backend API: http://localhost:8080
echo - Frontend: http://localhost:3000
echo - Admin Panel: http://localhost:3000/admin/login
echo - API Docs: http://localhost:8080/swagger-ui.html
echo.
echo Admin Credentials:
echo - Email: admin@gmail.com
echo - Password: admin123
echo.
echo Make sure XAMPP MySQL is running!
echo Access phpMyAdmin: http://localhost/phpmyadmin
echo.
echo Press any key to open admin panel...
pause >nul

:: Open admin panel
start http://localhost:3000/admin/login

echo.
echo Happy coding! 🚀
pause
