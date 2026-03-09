# 🚀 How to Run FashionStore Professionally

## ⚡ Quick Start (After Installing Prerequisites)

### 1️⃣ Double-click to run:
```
start-project.bat
```

This will automatically:
- ✅ Check all prerequisites
- ✅ Start backend (Spring Boot)
- ✅ Install frontend dependencies
- ✅ Start frontend (React)
- ✅ Open admin panel

---

## 📋 Prerequisites (Install First)

You need these tools installed:

### Required Downloads:
1. **Node.js:** https://nodejs.org/ (LTS version)
2. **Java JDK:** https://www.oracle.com/java/technologies/downloads/ (Java 17+)
3. **Maven:** https://maven.apache.org/download.cgi (Latest version)
4. **XAMPP:** https://www.apachefriends.org/ (For MySQL)

### Installation Order:
1. Install Node.js → Restart terminal
2. Install Java JDK → Set JAVA_HOME
3. Install Maven → Add to PATH
4. Install XAMPP → Start MySQL service

---

## 🔧 Manual Startup (Alternative)

### Step 1: Start Database
1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL**
3. Create database: `fashionstore_db`

### Step 2: Start Backend
```powershell
cd backend
mvn spring-boot:run
```

### Step 3: Start Frontend
```powershell
cd frontend
npm install  # First time only
npm run dev
```

---

## 🎯 Access Points

| Service | URL | Credentials |
|---------|-----|-------------|
| **User Site** | http://localhost:3000 | Register new account |
| **Admin Panel** | http://localhost:3000/admin/login | admin@gmail.com / admin123 |
| **API Docs** | http://localhost:8080/swagger-ui.html | - |
| **Database** | http://localhost/phpmyadmin | root / (no password) |

---

## 🔑 Admin Setup

### Create Admin User (One-time)
```sql
-- Run in phpMyAdmin:
USE fashionstore_db;

INSERT INTO users (email, password, first_name, last_name, phone, role, active, email_verified, created_at, updated_at)
VALUES ('admin@gmail.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Admin', 'User', '+91 9999999999', 'ADMIN', 1, 1, NOW(), NOW());
```

---

## 🐛 Troubleshooting

### Tools Not Found?
- **Node/npm not found:** Install Node.js and restart terminal
- **Java not found:** Install JDK and set JAVA_HOME
- **Maven not found:** Install Maven and add to PATH

### Services Not Starting?
- **Port 8080 busy:** Stop other Java applications
- **Port 3000 busy:** Stop other React apps
- **Database error:** Start XAMPP MySQL service

### Admin Login Issues?
- **Access denied:** Create admin user in database
- **Wrong credentials:** Use admin@gmail.com / admin123
- **Page not found:** Ensure frontend is running

---

## ✅ Success Indicators

### Backend Started Successfully:
```
Started FashionStoreApplication in X.XXX seconds
Tomcat started on port(s): 8080 (http)
```

### Frontend Started Successfully:
```
Local:   http://localhost:3000/
Network: http://192.168.x.x:3000/
ready - started server on 0.0.0.0:3000
```

### Database Connected:
- phpMyAdmin accessible
- `fashionstore_db` database exists
- Admin user created

---

## 🎉 You're Ready!

Once everything is running:

1. **Visit:** http://localhost:3000/admin/login
2. **Login:** admin@gmail.com / admin123
3. **Explore:** Dashboard, Products, Orders, Customers
4. **Enjoy:** Your professional e-commerce admin panel!

---

**Need detailed setup?** See `PROFESSIONAL_SETUP.md`

**Quick commands?** Use `start-project.bat`

**Happy coding! 🚀**
