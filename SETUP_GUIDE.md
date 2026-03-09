# 🚀 FashionStore - Complete Setup Guide

Follow these steps to get your FashionStore e-commerce platform up and running.

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] **Node.js 18+** installed ([Download](https://nodejs.org/))
- [ ] **Java 17+** installed ([Download](https://www.oracle.com/java/technologies/downloads/))
- [ ] **Maven 3.6+** installed ([Download](https://maven.apache.org/download.cgi))
- [ ] **XAMPP** installed ([Download](https://www.apachefriends.org/))
- [ ] **Git** installed (optional)
- [ ] **IDE** (VS Code, IntelliJ IDEA, or Eclipse)

---

## 🗄️ Step 1: Setup Database (XAMPP)

### 1.1 Start XAMPP

1. Open **XAMPP Control Panel**
2. Click **Start** for **Apache** and **MySQL**
3. Wait for both to show green "Running" status

### 1.2 Create Database

1. Click **Admin** button next to MySQL (opens phpMyAdmin)
2. Or navigate to: http://localhost/phpmyadmin
3. Click on **SQL** tab at the top
4. Open the file: `FashionStore/database/schema.sql`
5. Copy the entire content
6. Paste into the SQL query box
7. Click **Go** button to execute

### 1.3 Verify Database

You should see a success message. Verify by:
1. Click on **fashionstore_db** in the left sidebar
2. You should see 13 tables listed

✅ **Database setup complete!**

---

## ⚙️ Step 2: Setup Backend (Spring Boot)

### 2.1 Configure Database Connection

1. Navigate to: `FashionStore/backend/src/main/resources/application.yml`
2. Update the MySQL password (if you set one):

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/fashionstore_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
    username: root
    password:  # Add your MySQL password here if you have one
```

### 2.2 Install Dependencies

Open terminal/command prompt in the `backend` folder:

```bash
cd "C:\Users\vedan\Documents\My Projects\FashionStore\backend"
mvn clean install
```

This will download all dependencies (may take a few minutes first time).

### 2.3 Run Backend Server

```bash
mvn spring-boot:run
```

**Expected Output:**
```
Started FashionStoreApplication in X.XXX seconds
```

Backend is now running on: **http://localhost:8080**

✅ **Backend setup complete!**

**Keep this terminal window open.**

---

## 🎨 Step 3: Setup Frontend (React)

### 3.1 Install Dependencies

Open a **NEW** terminal/command prompt in the `frontend` folder:

```bash
cd "C:\Users\vedan\Documents\My Projects\FashionStore\frontend"
npm install
```

This will install all frontend dependencies (may take a few minutes).

### 3.2 Configure Environment

1. Copy `.env.example` to `.env`:

```bash
# Windows Command Prompt
copy .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

2. The `.env` file should contain:

```
VITE_API_URL=http://localhost:8080/api
```

### 3.3 Run Frontend Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

Frontend is now running on: **http://localhost:3000**

✅ **Frontend setup complete!**

**Keep this terminal window open.**

---

## 🎉 Step 4: Access the Application

You should now have **3 terminal windows open**:
1. ✅ XAMPP (MySQL running)
2. ✅ Backend (Spring Boot on port 8080)
3. ✅ Frontend (React on port 3000)

### Access Points

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main user interface |
| **Backend API** | http://localhost:8080/api | REST API endpoints |
| **Swagger UI** | http://localhost:8080/swagger-ui.html | API documentation |
| **phpMyAdmin** | http://localhost/phpmyadmin | Database management |

---

## 👤 Step 5: Create Admin Account

### Option A: Using Database (Recommended)

1. Open phpMyAdmin: http://localhost/phpmyadmin
2. Select `fashionstore_db` database
3. Click on `users` table
4. Click **Insert** tab
5. Fill in the form:

```
email: admin@fashionstore.com
password: $2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
first_name: Admin
last_name: User
phone: +91 9999999999
role: ADMIN
active: 1 (checked)
email_verified: 1 (checked)
```

6. Click **Go**

**Login Credentials:**
- Email: `admin@fashionstore.com`
- Password: `Admin@123`

### Option B: Using API

You can also register a normal user and manually change their role to ADMIN in the database.

---

## 🧪 Step 6: Test the Application

### Test User Features

1. Open http://localhost:3000
2. Click **Sign Up** and create a new account
3. Login with your credentials
4. Browse products
5. Add items to cart
6. Test wishlist
7. Try checkout process

### Test Admin Features

1. Login with admin credentials
2. Navigate to http://localhost:3000/admin
3. View dashboard
4. Try creating a product
5. Manage orders
6. View analytics

---

## 🐛 Troubleshooting

### Backend Won't Start

**Error: Port 8080 already in use**
```yaml
# Change port in application.yml
server:
  port: 8081
```

**Error: Cannot connect to database**
- Verify MySQL is running in XAMPP
- Check database name is `fashionstore_db`
- Verify username/password in `application.yml`

**Error: Java version**
```bash
# Check Java version
java -version

# Should be 17 or higher
```

### Frontend Won't Start

**Error: npm not found**
- Install Node.js from https://nodejs.org/

**Error: Port 3000 already in use**
- The Vite server will automatically try port 3001, 3002, etc.

**Error: Cannot connect to backend**
- Verify backend is running on port 8080
- Check `.env` file has correct `VITE_API_URL`

### Database Issues

**Error: Database doesn't exist**
- Re-run the `schema.sql` script in phpMyAdmin

**Error: Access denied**
- Check MySQL username/password
- Default XAMPP MySQL has no password for root

**Error: Table already exists**
```sql
-- Drop database and recreate
DROP DATABASE IF EXISTS fashionstore_db;
-- Then run schema.sql again
```

---

## 📱 Development Workflow

### Daily Development

1. **Start XAMPP** (MySQL)
2. **Start Backend**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. **Start Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```

### Making Changes

**Frontend Changes:**
- Edit files in `frontend/src/`
- Changes auto-reload (Hot Module Replacement)

**Backend Changes:**
- Edit files in `backend/src/`
- Save file
- Spring DevTools will auto-restart (or restart manually)

**Database Changes:**
- Make changes in phpMyAdmin
- Or update entity classes and let JPA update schema

---

## 🔧 Useful Commands

### Backend

```bash
# Clean and rebuild
mvn clean install

# Run tests
mvn test

# Package as JAR
mvn clean package

# Run JAR file
java -jar target/fashionstore-backend-1.0.0.jar
```

### Frontend

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Database

```bash
# Backup database
mysqldump -u root -p fashionstore_db > backup.sql

# Restore database
mysql -u root -p fashionstore_db < backup.sql
```

---

## 📚 Next Steps

1. ✅ **Explore the codebase**
   - Frontend: `frontend/src/`
   - Backend: `backend/src/main/java/com/fashionstore/`

2. ✅ **Read documentation**
   - [Frontend README](frontend/README.md)
   - [Backend README](backend/README.md)
   - [Database README](database/README.md)

3. ✅ **API Documentation**
   - http://localhost:8080/swagger-ui.html

4. ✅ **Customize**
   - Add more products
   - Customize styling
   - Add new features

---

## 🎓 Learning Resources

### Spring Boot
- [Official Documentation](https://spring.io/projects/spring-boot)
- [Spring Security](https://spring.io/projects/spring-security)

### React
- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)

### TailwindCSS
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

---

## ✅ Setup Complete!

You now have a fully functional e-commerce platform running locally!

**Happy Coding! 🚀**

---

## 📞 Need Help?

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the error messages carefully
3. Check the respective README files
4. Verify all prerequisites are installed correctly

**Common Issues:**
- Ensure all 3 services are running (MySQL, Backend, Frontend)
- Check firewall isn't blocking ports 3000, 8080, 3306
- Verify Node.js, Java, and Maven versions
