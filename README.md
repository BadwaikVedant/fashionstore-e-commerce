# 🛍️ FashionStore - Professional E-commerce Platform

A full-stack e-commerce application built with **React.js** and **Spring Boot**, featuring a modern UI, secure authentication, and comprehensive admin panel.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Security Features](#security-features)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Features
- ✅ User registration and authentication (JWT-based)
- ✅ Browse products with advanced filtering and search
- ✅ Product details with images, variants (size/color), and reviews
- ✅ Shopping cart management
- ✅ Wishlist functionality
- ✅ Multiple shipping addresses
- ✅ Order placement and tracking
- ✅ Order history and invoice download
- ✅ Product reviews and ratings
- ✅ Coupon code application
- ✅ User profile management

### Admin Features
- ✅ Admin dashboard with analytics
- ✅ Product management (CRUD operations)
- ✅ Category management
- ✅ Order management and status updates
- ✅ User management
- ✅ Coupon management
- ✅ Sales reports and analytics
- ✅ Inventory management
- ✅ Review moderation

### Security Features
- ✅ JWT-based authentication
- ✅ Password encryption (BCrypt)
- ✅ Role-based access control (USER/ADMIN)
- ✅ CORS configuration
- ✅ Input validation
- ✅ XSS protection
- ✅ SQL injection prevention

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **shadcn/ui** - UI components
- **React Router v6** - Routing
- **Zustand** - State management
- **React Query** - Server state
- **Axios** - HTTP client
- **Lucide React** - Icons

### Backend
- **Spring Boot 3.2** - Framework
- **Spring Security 6** - Authentication
- **Spring Data JPA** - ORM
- **MySQL 8** - Database
- **JWT (JJWT)** - Token authentication
- **Lombok** - Code generation
- **MapStruct** - DTO mapping
- **Swagger/OpenAPI** - API documentation
- **Maven** - Build tool

### Database
- **MySQL 8.0** - Relational database
- **XAMPP** - Local development environment

## 📁 Project Structure

```
FashionStore/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   ├── store/           # Zustand state management
│   │   ├── types/           # TypeScript definitions
│   │   ├── lib/             # Utility functions
│   │   └── App.tsx          # Main app component
│   ├── package.json
│   └── README.md
│
├── backend/                  # Spring Boot backend
│   ├── src/main/java/com/fashionstore/
│   │   ├── config/          # Configuration classes
│   │   ├── controller/      # REST controllers
│   │   ├── dto/             # Data Transfer Objects
│   │   ├── exception/       # Exception handling
│   │   ├── model/           # JPA entities
│   │   ├── repository/      # Data repositories
│   │   ├── security/        # Security components
│   │   └── service/         # Business logic
│   ├── pom.xml
│   └── README.md
│
├── database/                 # Database schema and docs
│   ├── schema.sql           # MySQL database schema
│   └── README.md
│
└── README.md                 # This file
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18+ and npm
- **Java** 17+
- **Maven** 3.6+
- **MySQL** 8.0+ (via XAMPP)
- **Git**

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd FashionStore
```

### 2. Setup Database

1. Start XAMPP and run MySQL
2. Open phpMyAdmin (http://localhost/phpmyadmin)
3. Go to SQL tab
4. Copy and execute `database/schema.sql`

Detailed instructions: [database/README.md](database/README.md)

### 3. Setup Backend

```bash
cd backend

# Update application.yml with your MySQL password
# src/main/resources/application.yml

# Install dependencies and run
mvn clean install
mvn spring-boot:run
```

Backend will start on: http://localhost:8080

### 4. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with backend URL
# VITE_API_URL=http://localhost:8080/api

# Run development server
npm run dev
```

Frontend will start on: http://localhost:3000

## 🎯 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Database:**
- Ensure XAMPP MySQL is running

### Production Build

**Backend:**
```bash
cd backend
mvn clean package
java -jar target/fashionstore-backend-1.0.0.jar
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 📚 API Documentation

Once the backend is running, access the API documentation:

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/api-docs

### Key Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

#### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/{id}` - Get product details
- `GET /api/products/featured` - Get featured products

#### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/items` - Add item to cart
- `DELETE /api/cart/items/{id}` - Remove item

#### Orders
- `POST /api/orders/checkout` - Place order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/{id}` - Get order details

#### Admin
- `GET /api/admin/dashboard/stats` - Dashboard stats
- `POST /api/admin/products` - Create product
- `GET /api/admin/orders` - Get all orders

## 🔒 Security Features

### Authentication
- JWT token-based authentication
- Access token (24 hours validity)
- Refresh token (7 days validity)
- Secure password hashing with BCrypt

### Authorization
- Role-based access control (RBAC)
- Protected routes for authenticated users
- Admin-only endpoints

### Data Protection
- Input validation on all endpoints
- SQL injection prevention via JPA
- XSS protection
- CORS configuration
- HTTPS ready

## 🎨 Default Credentials

### Admin Account
- **Email**: admin@gmail.com
- **Password**: admin123
- **Admin Panel**: http://localhost:3000/admin/login

### Test User Account
Create via registration or use:
- **Email**: user@test.com
- **Password**: User@123

## 📸 Screenshots

### User Interface
- Homepage with featured products
- Product listing with filters
- Product details page
- Shopping cart
- Checkout process
- Order tracking

### Admin Panel
- Dashboard with analytics
- Product management
- Order management
- User management

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🐛 Troubleshooting

### Backend Issues

**Port 8080 already in use:**
```yaml
# Change port in application.yml
server:
  port: 8081
```

**Database connection failed:**
- Verify MySQL is running in XAMPP
- Check credentials in application.yml
- Ensure database exists

### Frontend Issues

**API connection failed:**
- Verify backend is running
- Check VITE_API_URL in .env
- Check CORS configuration

**Build errors:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Environment Variables

### Backend (.env or application.yml)
```yaml
JWT_SECRET=your-secret-key
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8080/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary. All rights reserved.

## 👥 Authors

- **Developer** - Initial work

## 🙏 Acknowledgments

- Spring Boot Documentation
- React Documentation
- TailwindCSS
- shadcn/ui
- All open-source contributors

## 📞 Support

For support and queries:
- Create an issue in the repository
- Contact the development team

---

**Built with ❤️ in India**
