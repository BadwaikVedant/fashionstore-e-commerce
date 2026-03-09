# 📂 FashionStore - Complete Folder Structure

## 🌳 Project Tree

```
FashionStore/
│
├── 📁 frontend/                                    # React.js Frontend Application
│   ├── 📁 public/                                  # Static assets
│   ├── 📁 src/                                     # Source code
│   │   ├── 📁 components/                          # Reusable components
│   │   │   ├── 📁 layout/                          # Layout components
│   │   │   │   ├── Header.tsx                      # Navigation header
│   │   │   │   ├── Footer.tsx                      # Footer
│   │   │   │   └── Layout.tsx                      # Main layout wrapper
│   │   │   └── 📁 ui/                              # UI components (shadcn/ui)
│   │   │       ├── button.tsx                      # Button component
│   │   │       ├── input.tsx                       # Input component
│   │   │       ├── card.tsx                        # Card component
│   │   │       └── badge.tsx                       # Badge component
│   │   │
│   │   ├── 📁 pages/                               # Page components
│   │   │   ├── Home.tsx                            # Homepage
│   │   │   ├── Login.tsx                           # Login page
│   │   │   └── Register.tsx                        # Registration page
│   │   │
│   │   ├── 📁 services/                            # API service layer
│   │   │   ├── api.ts                              # Axios client setup
│   │   │   ├── authService.ts                      # Authentication APIs
│   │   │   ├── productService.ts                   # Product APIs
│   │   │   ├── cartService.ts                      # Cart APIs
│   │   │   ├── orderService.ts                     # Order APIs
│   │   │   ├── categoryService.ts                  # Category APIs
│   │   │   ├── reviewService.ts                    # Review APIs
│   │   │   ├── wishlistService.ts                  # Wishlist APIs
│   │   │   ├── addressService.ts                   # Address APIs
│   │   │   └── adminService.ts                     # Admin APIs
│   │   │
│   │   ├── 📁 store/                               # Zustand state management
│   │   │   ├── authStore.ts                        # Auth state
│   │   │   └── cartStore.ts                        # Cart state
│   │   │
│   │   ├── 📁 types/                               # TypeScript definitions
│   │   │   └── index.ts                            # All type definitions
│   │   │
│   │   ├── 📁 lib/                                 # Utility functions
│   │   │   └── utils.ts                            # Helper functions
│   │   │
│   │   ├── App.tsx                                 # Main app component
│   │   ├── main.tsx                                # Entry point
│   │   └── index.css                               # Global styles
│   │
│   ├── .env.example                                # Environment variables template
│   ├── .gitignore                                  # Git ignore rules
│   ├── index.html                                  # HTML template
│   ├── package.json                                # Dependencies
│   ├── tsconfig.json                               # TypeScript config
│   ├── vite.config.ts                              # Vite config
│   ├── tailwind.config.js                          # TailwindCSS config
│   ├── postcss.config.js                           # PostCSS config
│   └── README.md                                   # Frontend documentation
│
├── 📁 backend/                                     # Spring Boot Backend Application
│   ├── 📁 src/
│   │   ├── 📁 main/
│   │   │   ├── 📁 java/com/fashionstore/
│   │   │   │   ├── 📁 config/                      # Configuration classes
│   │   │   │   │   ├── SecurityConfig.java         # Spring Security setup
│   │   │   │   │   └── CorsConfig.java             # CORS configuration
│   │   │   │   │
│   │   │   │   ├── 📁 controller/                  # REST API controllers
│   │   │   │   │   └── AuthController.java         # Authentication endpoints
│   │   │   │   │
│   │   │   │   ├── 📁 dto/                         # Data Transfer Objects
│   │   │   │   │   ├── ApiResponse.java            # Standard API response
│   │   │   │   │   ├── 📁 auth/                    # Auth DTOs
│   │   │   │   │   │   ├── LoginRequest.java
│   │   │   │   │   │   ├── RegisterRequest.java
│   │   │   │   │   │   └── AuthResponse.java
│   │   │   │   │   └── 📁 user/                    # User DTOs
│   │   │   │   │       └── UserDTO.java
│   │   │   │   │
│   │   │   │   ├── 📁 exception/                   # Exception handling
│   │   │   │   │   ├── GlobalExceptionHandler.java # Global handler
│   │   │   │   │   ├── ResourceNotFoundException.java
│   │   │   │   │   ├── BadRequestException.java
│   │   │   │   │   └── UnauthorizedException.java
│   │   │   │   │
│   │   │   │   ├── 📁 model/                       # JPA Entity classes
│   │   │   │   │   ├── BaseEntity.java             # Base entity
│   │   │   │   │   ├── User.java                   # User entity
│   │   │   │   │   ├── Category.java               # Category entity
│   │   │   │   │   ├── Product.java                # Product entity
│   │   │   │   │   ├── ProductImage.java           # Product image
│   │   │   │   │   ├── ProductVariant.java         # Product variant
│   │   │   │   │   ├── Cart.java                   # Cart entity
│   │   │   │   │   ├── CartItem.java               # Cart item
│   │   │   │   │   ├── Order.java                  # Order entity
│   │   │   │   │   ├── OrderItem.java              # Order item
│   │   │   │   │   ├── Address.java                # Address entity
│   │   │   │   │   ├── Review.java                 # Review entity
│   │   │   │   │   ├── Wishlist.java               # Wishlist entity
│   │   │   │   │   └── Coupon.java                 # Coupon entity
│   │   │   │   │
│   │   │   │   ├── 📁 repository/                  # Spring Data JPA repositories
│   │   │   │   │   ├── UserRepository.java
│   │   │   │   │   ├── ProductRepository.java
│   │   │   │   │   ├── CategoryRepository.java
│   │   │   │   │   ├── CartRepository.java
│   │   │   │   │   ├── OrderRepository.java
│   │   │   │   │   ├── ReviewRepository.java
│   │   │   │   │   ├── WishlistRepository.java
│   │   │   │   │   ├── AddressRepository.java
│   │   │   │   │   └── CouponRepository.java
│   │   │   │   │
│   │   │   │   ├── 📁 security/                    # Security components
│   │   │   │   │   ├── JwtUtil.java                # JWT utilities
│   │   │   │   │   ├── JwtAuthenticationFilter.java # JWT filter
│   │   │   │   │   └── CustomUserDetailsService.java # User details
│   │   │   │   │
│   │   │   │   ├── 📁 service/                     # Business logic layer
│   │   │   │   │   └── AuthService.java            # Auth service
│   │   │   │   │
│   │   │   │   └── FashionStoreApplication.java    # Main application class
│   │   │   │
│   │   │   └── 📁 resources/                       # Resource files
│   │   │       ├── application.yml                 # Main configuration
│   │   │       └── application-dev.yml             # Dev configuration
│   │   │
│   │   └── 📁 test/                                # Test files
│   │       └── 📁 java/com/fashionstore/
│   │
│   ├── .gitignore                                  # Git ignore rules
│   ├── pom.xml                                     # Maven dependencies
│   └── README.md                                   # Backend documentation
│
├── 📁 database/                                    # Database files
│   ├── schema.sql                                  # MySQL database schema
│   └── README.md                                   # Database documentation
│
├── README.md                                       # Main project documentation
├── SETUP_GUIDE.md                                  # Step-by-step setup guide
├── QUICK_START.md                                  # Quick reference
├── PROJECT_SUMMARY.md                              # Project summary
└── FOLDER_STRUCTURE.md                             # This file
```

---

## 📊 File Count Summary

### Frontend
- **Total Files:** 30+
- **Components:** 8 files
- **Pages:** 3 files
- **Services:** 9 files
- **Stores:** 2 files
- **Config Files:** 7 files

### Backend
- **Total Files:** 35+
- **Entities:** 13 files
- **Repositories:** 9 files
- **Controllers:** 1 file (more to be added)
- **Services:** 1 file (more to be added)
- **DTOs:** 5 files
- **Security:** 3 files
- **Config:** 2 files
- **Exceptions:** 4 files

### Database
- **Schema File:** 1 file
- **Tables:** 13 tables

### Documentation
- **README Files:** 5 files
- **Guide Files:** 3 files

---

## 🎯 Key Directories Explained

### Frontend

#### `/src/components/`
Reusable UI components that can be used across multiple pages.
- **layout/** - Components for page structure (Header, Footer)
- **ui/** - Basic UI elements (Button, Input, Card)

#### `/src/pages/`
Full page components that represent routes in the application.

#### `/src/services/`
API integration layer - all backend communication happens here.

#### `/src/store/`
Global state management using Zustand.

#### `/src/types/`
TypeScript type definitions for type safety.

### Backend

#### `/config/`
Application configuration classes (Security, CORS, etc.)

#### `/controller/`
REST API endpoints - handles HTTP requests/responses.

#### `/dto/`
Data Transfer Objects - shapes data for API responses.

#### `/exception/`
Custom exceptions and global error handling.

#### `/model/`
JPA entities - maps to database tables.

#### `/repository/`
Data access layer - database queries.

#### `/security/`
Authentication and authorization logic.

#### `/service/`
Business logic - core application functionality.

---

## 🔍 Important Files

### Configuration Files

| File | Purpose |
|------|---------|
| `frontend/package.json` | Frontend dependencies |
| `frontend/vite.config.ts` | Vite build configuration |
| `frontend/tailwind.config.js` | TailwindCSS styling |
| `frontend/.env` | Environment variables |
| `backend/pom.xml` | Backend dependencies |
| `backend/application.yml` | Backend configuration |
| `database/schema.sql` | Database structure |

### Entry Points

| File | Purpose |
|------|---------|
| `frontend/src/main.tsx` | Frontend entry point |
| `frontend/src/App.tsx` | Main React component |
| `backend/.../FashionStoreApplication.java` | Backend entry point |

### Documentation

| File | Purpose |
|------|---------|
| `README.md` | Main project overview |
| `SETUP_GUIDE.md` | Installation instructions |
| `QUICK_START.md` | Quick reference |
| `PROJECT_SUMMARY.md` | Detailed summary |
| `FOLDER_STRUCTURE.md` | This file |

---

## 📦 Dependencies Overview

### Frontend Dependencies
```json
{
  "react": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.2",
  "@tanstack/react-query": "^5.12.2",
  "zustand": "^4.4.7",
  "tailwindcss": "^3.3.6",
  "lucide-react": "^0.294.0"
}
```

### Backend Dependencies
```xml
<dependencies>
  <dependency>spring-boot-starter-web</dependency>
  <dependency>spring-boot-starter-security</dependency>
  <dependency>spring-boot-starter-data-jpa</dependency>
  <dependency>mysql-connector-j</dependency>
  <dependency>jjwt-api</dependency>
  <dependency>lombok</dependency>
</dependencies>
```

---

## 🎨 Naming Conventions

### Frontend
- **Components:** PascalCase (e.g., `Header.tsx`)
- **Services:** camelCase (e.g., `authService.ts`)
- **Stores:** camelCase (e.g., `authStore.ts`)
- **Types:** PascalCase (e.g., `User`, `Product`)

### Backend
- **Classes:** PascalCase (e.g., `UserController.java`)
- **Methods:** camelCase (e.g., `findByEmail()`)
- **Variables:** camelCase (e.g., `userId`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `MAX_SIZE`)

### Database
- **Tables:** snake_case (e.g., `product_variants`)
- **Columns:** snake_case (e.g., `first_name`)
- **Indexes:** idx_column_name (e.g., `idx_email`)

---

## 🚀 Where to Add New Features

### Adding a New Page (Frontend)
1. Create component in `frontend/src/pages/NewPage.tsx`
2. Add route in `frontend/src/App.tsx`
3. Add navigation link in `frontend/src/components/layout/Header.tsx`

### Adding a New API Endpoint (Backend)
1. Create DTO in `backend/src/.../dto/`
2. Add method in Service class `backend/src/.../service/`
3. Add endpoint in Controller `backend/src/.../controller/`

### Adding a New Database Table
1. Create entity in `backend/src/.../model/`
2. Create repository in `backend/src/.../repository/`
3. Update `database/schema.sql`

---

## ✅ Checklist for New Developers

- [ ] Understand the folder structure
- [ ] Review key configuration files
- [ ] Check naming conventions
- [ ] Read component/class documentation
- [ ] Understand the data flow
- [ ] Review API endpoints
- [ ] Check database schema

---

**Need help navigating?** Refer to individual README files in each directory!
