# ⚡ FashionStore - Quick Start Guide

## 🚀 Start Everything in 3 Steps

### Step 1: Start Database (XAMPP)
```
1. Open XAMPP Control Panel
2. Start MySQL
3. Import database/schema.sql in phpMyAdmin
```

### Step 2: Start Backend
```bash
cd backend
mvn spring-boot:run
```
✅ Backend running on: http://localhost:8080

### Step 3: Start Frontend
```bash
cd frontend
npm install  # First time only
npm run dev
```
✅ Frontend running on: http://localhost:3000

---

## 📋 Quick Commands

### Backend
```bash
# Install dependencies
mvn clean install

# Run application
mvn spring-boot:run

# Run tests
mvn test

# Build JAR
mvn clean package
```

### Frontend
```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔑 Default Credentials

### Admin Account
- **Email:** admin@fashionstore.com
- **Password:** Admin@123

### Create Admin in Database
```sql
INSERT INTO users (email, password, first_name, last_name, phone, role, active, email_verified) 
VALUES (
    'admin@fashionstore.com',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'Admin', 'User', '+91 9999999999', 'ADMIN', 1, 1
);
```

---

## 🌐 Access Points

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8080/api |
| Swagger UI | http://localhost:8080/swagger-ui.html |
| phpMyAdmin | http://localhost/phpmyadmin |

---

## 🛠️ Configuration Files

### Backend Database Config
**File:** `backend/src/main/resources/application.yml`
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/fashionstore_db
    username: root
    password: # your MySQL password
```

### Frontend API Config
**File:** `frontend/.env`
```
VITE_API_URL=http://localhost:8080/api
```

---

## 🐛 Common Issues

### Backend won't start
```bash
# Check Java version (need 17+)
java -version

# Check if port 8080 is free
netstat -ano | findstr :8080
```

### Frontend won't start
```bash
# Check Node version (need 18+)
node -v

# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Database connection failed
```
1. Ensure MySQL is running in XAMPP
2. Check database name: fashionstore_db
3. Verify username/password in application.yml
```

---

## 📁 Project Structure

```
FashionStore/
├── frontend/          # React app
├── backend/           # Spring Boot app
├── database/          # SQL schema
├── README.md          # Main docs
├── SETUP_GUIDE.md     # Detailed setup
└── QUICK_START.md     # This file
```

---

## 🎯 Key Endpoints

### Authentication
```
POST /api/auth/register  # Register user
POST /api/auth/login     # Login user
POST /api/auth/logout    # Logout user
```

### Products (Public)
```
GET  /api/products           # Get all products
GET  /api/products/{id}      # Get product by ID
GET  /api/products/featured  # Get featured products
```

### Cart (Authenticated)
```
GET    /api/cart              # Get user cart
POST   /api/cart/items        # Add to cart
DELETE /api/cart/items/{id}   # Remove from cart
```

### Orders (Authenticated)
```
POST /api/orders/checkout     # Place order
GET  /api/orders/my-orders    # Get user orders
```

### Admin (Admin Only)
```
GET  /api/admin/dashboard/stats  # Dashboard stats
POST /api/admin/products         # Create product
GET  /api/admin/orders           # Get all orders
```

---

## 💡 Development Tips

### Hot Reload
- **Frontend:** Auto-reloads on file save
- **Backend:** Spring DevTools auto-restarts

### Debug Mode
```bash
# Backend with debug
mvn spring-boot:run -Dspring-boot.run.jvmArguments="-Xdebug"

# Frontend with source maps (default in dev)
npm run dev
```

### View Logs
- **Backend:** Console output
- **Frontend:** Browser console (F12)
- **Database:** phpMyAdmin → SQL tab

---

## 📚 Documentation

- **Full Setup:** See `SETUP_GUIDE.md`
- **Project Details:** See `README.md`
- **API Docs:** http://localhost:8080/swagger-ui.html
- **Frontend Docs:** `frontend/README.md`
- **Backend Docs:** `backend/README.md`
- **Database Docs:** `database/README.md`

---

## ✅ Checklist

Before starting development:
- [ ] XAMPP MySQL is running
- [ ] Database schema imported
- [ ] Backend running (port 8080)
- [ ] Frontend running (port 3000)
- [ ] Can access http://localhost:3000
- [ ] Can login/register

---

## 🎉 You're Ready!

Open http://localhost:3000 and start developing!

**Need help?** Check `SETUP_GUIDE.md` for detailed instructions.
