@echo off
echo ========================================
echo    FashionStore - Tools Check
echo ========================================
echo.

echo Checking required development tools...
echo.

echo [1/4] Node.js:
node --version 2>nul && (
    echo [✓] Node.js is installed
    node --version
) || (
    echo [✗] Node.js NOT installed
    echo     Download from: https://nodejs.org/
)

echo.
echo [2/4] Java JDK:
java -version 2>nul && (
    echo [✓] Java is installed
    java -version 2>&1 | findstr "version"
) || (
    echo [✗] Java NOT installed
    echo     Download from: https://www.oracle.com/java/technologies/downloads/
)

echo.
echo [3/4] Apache Maven:
mvn --version 2>nul && (
    echo [✓] Maven is installed
    mvn --version 2>&1 | findstr "Apache Maven"
) || (
    echo [✗] Maven NOT installed
    echo     Download from: https://maven.apache.org/download.cgi
)

echo.
echo [4/4] XAMPP MySQL:
tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe" >NUL && (
    echo [✓] MySQL is running
) || (
    echo [✗] MySQL NOT running
    echo     Start XAMPP and run MySQL service
)

echo.
echo ========================================
echo Installation Status Summary:
echo ========================================

:: Count installed tools
set /a count=0

node --version >nul 2>&1 && set /a count+=1
java -version >nul 2>&1 && set /a count+=1
mvn --version >nul 2>&1 && set /a count+=1
tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe" >NUL && set /a count+=1

echo Tools installed: %count%/4

if %count%==4 (
    echo.
    echo [🎉] All tools are ready!
    echo You can now run the project:
    echo.
    echo   1. Double-click: start-project.bat
    echo   2. Or manually run backend and frontend
    echo.
) else (
    echo.
    echo [⚠️] Missing tools detected!
    echo Please install missing tools first.
    echo See: INSTALL_TOOLS.md for detailed instructions
    echo.
)

echo Press any key to continue...
pause >nul
