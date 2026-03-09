# 🛠️ Install Required Tools - Step by Step

## Current Issue: Missing Development Tools

You need to install these tools to run the FashionStore project:

---

## 1️⃣ Install Node.js (Required for Frontend)

### Download & Install:
1. **Go to:** https://nodejs.org/
2. **Click:** "Download Node.js (LTS)" - the green button
3. **Run:** the downloaded installer (.msi file)
4. **Follow:** installation wizard (use default settings)
5. **Restart:** your computer or at least PowerShell/Command Prompt

### Verify Installation:
```powershell
node --version
npm --version
```

**Expected Output:**
```
v20.x.x (or v18.x.x)
10.x.x (or 9.x.x)
```

---

## 2️⃣ Install Java JDK (Required for Backend)

### Download & Install:
1. **Go to:** https://www.oracle.com/java/technologies/downloads/
2. **Select:** Java 17 or Java 21 (LTS versions)
3. **Download:** Windows x64 Installer
4. **Run:** the installer and follow wizard
5. **Note:** Installation path (usually `C:\Program Files\Java\jdk-17`)

### Set Environment Variables:
1. **Press:** `Win + R`, type `sysdm.cpl`, press Enter
2. **Click:** Advanced → Environment Variables
3. **Add:** New System Variable:
   - Name: `JAVA_HOME`
   - Value: `C:\Program Files\Java\jdk-17` (your Java path)
4. **Edit:** PATH variable, add: `%JAVA_HOME%\bin`
5. **Click:** OK to save

### Verify Installation:
```powershell
java -version
javac -version
```

---

## 3️⃣ Install Apache Maven (Required for Backend)

### Download & Install:
1. **Go to:** https://maven.apache.org/download.cgi
2. **Download:** Binary zip archive (apache-maven-3.x.x-bin.zip)
3. **Extract:** to `C:\Program Files\Apache\maven`
4. **Add to PATH:** `C:\Program Files\Apache\maven\bin`

### Add to PATH:
1. **Press:** `Win + R`, type `sysdm.cpl`
2. **Go to:** Advanced → Environment Variables
3. **Edit:** System PATH variable
4. **Add:** `C:\Program Files\Apache\maven\bin`
5. **Click:** OK

### Verify Installation:
```powershell
mvn --version
```

---

## 4️⃣ Install XAMPP (Required for Database)

### Download & Install:
1. **Go to:** https://www.apachefriends.org/
2. **Download:** XAMPP for Windows
3. **Run:** installer as Administrator
4. **Select:** Apache, MySQL, phpMyAdmin
5. **Install:** to default location

### Start Services:
1. **Open:** XAMPP Control Panel
2. **Start:** Apache and MySQL services
3. **Verify:** Green "Running" status

---

## 🚀 Quick Installation Script

Save this as `install-check.bat` and run it to check installations:

```batch
@echo off
echo Checking installations...
echo.

echo Node.js:
node --version 2>nul && echo [OK] Node.js installed || echo [MISSING] Install Node.js

echo.
echo Java:
java -version 2>nul && echo [OK] Java installed || echo [MISSING] Install Java JDK

echo.
echo Maven:
mvn --version 2>nul && echo [OK] Maven installed || echo [MISSING] Install Maven

echo.
echo All tools check complete!
pause
```

---

## ✅ Installation Order (Recommended)

1. **Install Node.js** → Restart terminal
2. **Install Java JDK** → Set JAVA_HOME
3. **Install Maven** → Add to PATH
4. **Install XAMPP** → Start MySQL
5. **Verify all tools** → Run commands above

---

## 🎯 After Installation

Once all tools are installed, you can run:

```powershell
# Navigate to project
cd "C:\Users\vedan\Documents\My Projects\FashionStore"

# Run the startup script
start-project.bat
```

Or manually:

```powershell
# Start backend
cd backend
mvn spring-boot:run

# Start frontend (new terminal)
cd frontend
npm install
npm run dev
```

---

## 🐛 Common Issues

### Node.js Issues:
- **Not recognized:** Restart terminal after installation
- **Permission error:** Run as Administrator
- **Old version:** Uninstall and reinstall latest LTS

### Java Issues:
- **JAVA_HOME not set:** Follow environment variable steps
- **Wrong version:** Install Java 17 or 21 (LTS)
- **Path issues:** Add `%JAVA_HOME%\bin` to PATH

### Maven Issues:
- **Not in PATH:** Add Maven bin folder to PATH
- **Java not found:** Ensure Java is installed first
- **Permission issues:** Run as Administrator

### XAMPP Issues:
- **Port conflicts:** Stop IIS or other web servers
- **Service won't start:** Run XAMPP as Administrator
- **MySQL error:** Check if MySQL service is already running

---

## 📞 Need Help?

If you encounter issues:

1. **Check:** Each tool individually with version commands
2. **Restart:** Terminal/PowerShell after installations
3. **Run as:** Administrator if permission issues
4. **Verify:** Environment variables are set correctly

---

## 🎉 Success!

When all tools are installed, you'll see:

```powershell
C:\> node --version
v20.10.0

C:\> java -version
java version "17.0.8"

C:\> mvn --version
Apache Maven 3.9.5

C:\> # XAMPP running with green status
```

**Then you're ready to run the FashionStore project! 🚀**
