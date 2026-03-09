# 🚀 Professional Setup Guide - FashionStore

## 📋 Prerequisites Installation

To run the FashionStore project professionally, you need to install the following tools:

### 1️⃣ Node.js & npm (for Frontend)

**Download & Install:**
1. Go to: https://nodejs.org/
2. Download **LTS version** (recommended)
3. Run installer with default settings
4. Restart your terminal/PowerShell

**Verify Installation:**
```powershell
node --version    # Should show v18.x.x or v20.x.x
npm --version     # Should show v9.x.x or v10.x.x
```

### 2️⃣ Java JDK (for Backend)

**Download & Install:**
1. Go to: https://www.oracle.com/java/technologies/downloads/
2. Download **Java 17 or 21 JDK**
3. Install with default settings
4. Set JAVA_HOME environment variable

**Verify Installation:**
```powershell
java -version     # Should show Java 17 or 21
javac -version    # Should show Java compiler
```

### 3️⃣ Apache Maven (for Backend Build)

**Download & Install:**
1. Go to: https://maven.apache.org/download.cgi
2. Download **Binary zip archive**
3. Extract to `C:\Program Files\Apache\maven`
4. Add `C:\Program Files\Apache\maven\bin` to PATH

**Verify Installation:**
```powershell
mvn --version     # Should show Maven 3.x.x
```

### 4️⃣ XAMPP (for MySQL Database)

**Download & Install:**
1. Go to: https://www.apachefriends.org/
2. Download **XAMPP for Windows**
3. Install with MySQL and phpMyAdmin
4. Start Apache and MySQL services

**Verify Installation:**
- Open XAMPP Control Panel
- Start Apache and MySQL
- Access: http://localhost/phpmyadmin

---

## 🔧 Environment Setup

### Set Environment Variables

**Add to Windows PATH:**
1. Press `Win + R`, type `sysdm.cpl`
2. Go to **Advanced** → **Environment Variables**
3. Add these to **System PATH**:
   - `C:\Program Files\nodejs\`
   - `C:\Program Files\Java\jdk-17\bin` (or your Java path)
   - `C:\Program Files\Apache\maven\bin`

### Verify All Tools

```powershell
# Check all installations
node --version
npm --version
java -version
mvn --version
```

---

## 🚀 Professional Project Startup

### Step 1: Database Setup

**Start XAMPP:**
1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL**
3. Click **Admin** next to MySQL (opens phpMyAdmin)

**Create Database:**
```sql
-- In phpMyAdmin, run this SQL:
CREATE DATABASE fashionstore_db;
USE fashionstore_db;

-- Import the schema from: database/schema.sql
-- Or run the complete schema manually
```

**Create Admin User:**
```sql
-- Create admin user
INSERT INTO users (
    email, password, first_name, last_name, phone, 
    role, active, email_verified, created_at, updated_at
) VALUES (
    'admin@gmail.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'Admin', 'User', '+91 9999999999',
    'ADMIN', 1, 1, NOW(), NOW()
);
```

### Step 2: Backend Startup

**Open PowerShell/Terminal:**
```powershell
# Navigate to backend directory
cd "C:\Users\vedan\Documents\My Projects\FashionStore\backend"

# Clean and install dependencies
mvn clean install

# Start Spring Boot application
mvn spring-boot:run
```

**Expected Output:**
```
Started FashionStoreApplication in X.XXX seconds
Tomcat started on port(s): 8080 (http)
```

**Verify Backend:**
- API: http://localhost:8080/api/health
- Swagger: http://localhost:8080/swagger-ui.html

### Step 3: Frontend Startup

**Open New PowerShell/Terminal:**
```powershell
# Navigate to frontend directory
cd "C:\Users\vedan\Documents\My Projects\FashionStore\frontend"

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
Local:   http://localhost:3000/
Network: http://192.168.x.x:3000/
```

**Verify Frontend:**
- User Site: http://localhost:3000
- Admin Panel: http://localhost:3000/admin/login

---

## 🎯 Professional Access Points

### User Interface
- **Homepage:** http://localhost:3000
- **Login:** http://localhost:3000/login
- **Register:** http://localhost:3000/register

### Admin Panel
- **Admin Login:** http://localhost:3000/admin/login
- **Dashboard:** http://localhost:3000/admin/dashboard
- **Products:** http://localhost:3000/admin/products
- **Orders:** http://localhost:3000/admin/orders
- **Customers:** http://localhost:3000/admin/customers

### Backend API
- **API Base:** http://localhost:8080/api
- **Swagger Docs:** http://localhost:8080/swagger-ui.html
- **Health Check:** http://localhost:8080/api/health

### Database
- **phpMyAdmin:** http://localhost/phpmyadmin
- **Database:** fashionstore_db

---

## 🔑 Login Credentials

### Admin Access
- **Email:** admin@gmail.com
- **Password:** admin123
- **URL:** http://localhost:3000/admin/login

### Test User (Create via registration)
- **Email:** user@test.com
- **Password:** User@123

---

## 🔍 Troubleshooting

### Common Issues & Solutions

**1. Port Already in Use**
```powershell
# Check what's using port 8080
netstat -ano | findstr :8080

# Kill process if needed
taskkill /PID <PID> /F
```

**2. Database Connection Error**
- Ensure XAMPP MySQL is running
- Check database name: `fashionstore_db`
- Verify connection settings in `application.properties`

**3. Frontend Build Errors**
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

**4. Backend Build Errors**
```powershell
# Clean Maven cache
mvn clean

# Force update dependencies
mvn clean install -U
```

**5. Admin Login Issues**
- Verify admin user exists in database
- Check email: admin@gmail.com
- Check password: admin123
- Ensure backend is running

---

## 📊 Service Status Check

### Quick Health Check Commands

```powershell
# Check if services are running
curl http://localhost:8080/api/health  # Backend
curl http://localhost:3000             # Frontend
```

### Service Ports
- **Frontend:** 3000
- **Backend:** 8080
- **MySQL:** 3306
- **Apache:** 80
- **phpMyAdmin:** 80/phpmyadmin

---

## 🎨 Development Workflow

### Daily Startup Routine

1. **Start XAMPP** (Apache + MySQL)
2. **Start Backend** (`mvn spring-boot:run`)
3. **Start Frontend** (`npm run dev`)
4. **Verify Services** (check URLs)
5. **Start Development**

### Professional Development

```powershell
# Terminal 1: Backend
cd backend
mvn spring-boot:run

# Terminal 2: Frontend  
cd frontend
npm run dev

# Terminal 3: Available for commands
# Use for git, testing, etc.
```

---

## 🚀 Production Deployment (Future)

### Build for Production

**Frontend:**
```powershell
cd frontend
npm run build
# Creates dist/ folder
```

**Backend:**
```powershell
cd backend
mvn clean package
# Creates target/fashionstore-0.0.1-SNAPSHOT.jar
```

---

## 📚 Additional Resources

### Documentation
- **Main README:** README.md
- **Quick Start:** QUICK_START.md
- **Admin Setup:** ADMIN_SETUP.md
- **Project Structure:** FOLDER_STRUCTURE.md

### Development Tools
- **VS Code:** Recommended IDE
- **Postman:** API testing
- **MySQL Workbench:** Database management
- **Git:** Version control

---

## ✅ Installation Checklist

- [ ] Node.js & npm installed
- [ ] Java JDK installed
- [ ] Maven installed
- [ ] XAMPP installed
- [ ] Environment variables set
- [ ] All tools verified
- [ ] Database created
- [ ] Admin user created
- [ ] Backend running
- [ ] Frontend running
- [ ] Admin login working

---

## 🎉 Ready to Go!

Once all tools are installed and services are running:

1. **Access Admin Panel:** http://localhost:3000/admin/login
2. **Login with:** admin@gmail.com / admin123
3. **Explore Dashboard:** View statistics and manage data
4. **User Site:** http://localhost:3000

**Happy Coding! 🚀**

---

**Need Help?**
- Check troubleshooting section above
- Verify all prerequisites are installed
- Ensure all services are running
- Check console logs for errors
