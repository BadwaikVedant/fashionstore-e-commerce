# 🔧 Troubleshooting Guide - FashionStore

## 🚨 Current Issue: "Unable to run the project"

### Root Cause: Missing Development Tools

The project requires 4 tools to run:
- ❌ **Node.js** (for React frontend)
- ❌ **Java JDK** (for Spring Boot backend)  
- ❌ **Maven** (for building backend)
- ❌ **XAMPP** (for MySQL database)

---

## 🛠️ SOLUTION: Install Required Tools

### Step 1: Check Current Status
Run this to see what's missing:
```
install-check.bat
```

### Step 2: Install Missing Tools

#### Install Node.js (Frontend)
1. Go to: https://nodejs.org/
2. Download LTS version (green button)
3. Run installer with default settings
4. Restart PowerShell/Command Prompt

#### Install Java JDK (Backend)
1. Go to: https://www.oracle.com/java/technologies/downloads/
2. Download Java 17 or 21 (Windows x64 Installer)
3. Install and note the path
4. Set JAVA_HOME environment variable

#### Install Maven (Build Tool)
1. Go to: https://maven.apache.org/download.cgi
2. Download binary zip archive
3. Extract to C:\Program Files\Apache\maven
4. Add bin folder to PATH

#### Install XAMPP (Database)
1. Go to: https://www.apachefriends.org/
2. Download XAMPP for Windows
3. Install with Apache, MySQL, phpMyAdmin
4. Start Apache and MySQL services

---

## ⚡ Quick Fix Commands

After installing tools, verify:

```powershell
# Check Node.js
node --version
npm --version

# Check Java
java -version

# Check Maven  
mvn --version

# Check if tools are ready
install-check.bat
```

---

## 🚀 Run Project (After Tools Installed)

### Option 1: Automated (Recommended)
```
start-project.bat
```

### Option 2: Manual
```powershell
# Terminal 1: Backend
cd backend
mvn spring-boot:run

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

---

## 🎯 Expected Results

### When Tools Are Ready:
```
C:\> node --version
v20.10.0

C:\> java -version  
java version "17.0.8"

C:\> mvn --version
Apache Maven 3.9.5
```

### When Project Runs Successfully:
- **Backend:** http://localhost:8080 (Spring Boot started)
- **Frontend:** http://localhost:3000 (React dev server)
- **Admin Panel:** http://localhost:3000/admin/login

---

## 🐛 Common Errors & Solutions

### "node is not recognized"
**Cause:** Node.js not installed or not in PATH  
**Solution:** Install Node.js from nodejs.org, restart terminal

### "java is not recognized"  
**Cause:** Java JDK not installed or JAVA_HOME not set  
**Solution:** Install Java JDK, set JAVA_HOME environment variable

### "mvn is not recognized"
**Cause:** Maven not installed or not in PATH  
**Solution:** Install Maven, add bin folder to PATH

### "Port 8080 already in use"
**Cause:** Another application using port 8080  
**Solution:** Stop other Java apps or change port in application.properties

### "Port 3000 already in use"  
**Cause:** Another React app running  
**Solution:** Stop other React apps or use different port

### "Database connection failed"
**Cause:** MySQL not running  
**Solution:** Start XAMPP MySQL service

---

## 📋 Installation Checklist

- [ ] Node.js installed and working (`node --version`)
- [ ] Java JDK installed and working (`java -version`)  
- [ ] Maven installed and working (`mvn --version`)
- [ ] XAMPP installed and MySQL running
- [ ] Environment variables set (JAVA_HOME, PATH)
- [ ] All tools verified with `install-check.bat`

---

## 🎯 Next Steps After Installation

1. **Run:** `install-check.bat` to verify all tools
2. **Start:** XAMPP and run MySQL service  
3. **Execute:** `start-project.bat` to start everything
4. **Access:** http://localhost:3000/admin/login
5. **Login:** admin@gmail.com / admin123 (after creating admin user)

---

## 📞 Still Having Issues?

### Check These Files:
- **INSTALL_TOOLS.md** - Detailed installation guide
- **PROFESSIONAL_SETUP.md** - Complete setup instructions  
- **RUN_INSTRUCTIONS.md** - How to run after setup

### Run These Scripts:
- **install-check.bat** - Check what's installed
- **start-project.bat** - Start everything (after tools installed)

---

## 🎉 Success Indicators

### Tools Installed Successfully:
```
[✓] Node.js is installed
[✓] Java is installed  
[✓] Maven is installed
[✓] MySQL is running
Tools installed: 4/4
```

### Project Running Successfully:
```
Started FashionStoreApplication in X.XXX seconds
Local: http://localhost:3000/
ready - started server on 0.0.0.0:3000
```

**Once you see these messages, your FashionStore is ready! 🚀**
