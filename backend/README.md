# FashionStore Backend

Professional Spring Boot backend for FashionStore e-commerce platform.

## Tech Stack

- **Spring Boot 3.2.0** - Latest Spring Boot framework
- **Spring Security 6** - JWT-based authentication
- **Spring Data JPA** - Database operations with Hibernate
- **MySQL** - Relational database
- **Lombok** - Reduce boilerplate code
- **MapStruct** - DTO mapping
- **JWT (JJWT)** - Token-based authentication
- **Swagger/OpenAPI** - API documentation
- **Maven** - Dependency management

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+ (XAMPP)
- IDE (IntelliJ IDEA / Eclipse / VS Code)

## Installation

### 1. Setup MySQL Database

Start XAMPP and ensure MySQL is running on port 3306.

The application will automatically create the database `fashionstore_db` on first run.

### 2. Configure Application

Update `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/fashionstore_db?createDatabaseIfNotExist=true
    username: root
    password: your_mysql_password  # Update if you have a password
```

### 3. Install Dependencies

```bash
mvn clean install
```

### 4. Run Application

```bash
mvn spring-boot:run
```

The server will start on http://localhost:8080

## API Documentation

Once the application is running, access Swagger UI at:
- http://localhost:8080/swagger-ui.html

API Docs JSON:
- http://localhost:8080/api-docs

## Project Structure

```
src/main/java/com/fashionstore/
├── config/              # Configuration classes (Security, CORS)
├── controller/          # REST API controllers
├── dto/                 # Data Transfer Objects
├── exception/           # Custom exceptions and handlers
├── model/               # JPA Entity classes
├── repository/          # Spring Data JPA repositories
├── security/            # JWT and security components
├── service/             # Business logic layer
└── util/                # Utility classes
```

## Key Features

### Security
- JWT-based authentication
- Password encryption with BCrypt
- Role-based access control (USER, ADMIN)
- CORS configuration
- Request validation

### Database
- JPA/Hibernate ORM
- Automatic schema generation
- Entity auditing (createdAt, updatedAt)
- Optimized queries with indexes

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

#### Products (Public)
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/featured` - Get featured products
- `GET /api/products/trending` - Get trending products

#### Cart (Authenticated)
- `GET /api/cart` - Get user cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/{id}` - Update cart item
- `DELETE /api/cart/items/{id}` - Remove cart item

#### Orders (Authenticated)
- `POST /api/orders/checkout` - Place order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/{id}` - Get order details

#### Admin (Admin Only)
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/{id}` - Update product
- `DELETE /api/admin/products/{id}` - Delete product
- `GET /api/admin/orders` - Get all orders
- `PATCH /api/admin/orders/{id}/status` - Update order status

## Environment Variables

Create a `.env` file or set environment variables:

```
JWT_SECRET=your-secret-key-here
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

## Testing

Run tests:
```bash
mvn test
```

## Build for Production

```bash
mvn clean package
```

The JAR file will be created in `target/fashionstore-backend-1.0.0.jar`

Run the JAR:
```bash
java -jar target/fashionstore-backend-1.0.0.jar
```

## Database Schema

The application uses JPA to auto-generate the database schema. Key tables:

- `users` - User accounts
- `products` - Product catalog
- `product_images` - Product images
- `product_variants` - Size/color variants
- `categories` - Product categories
- `carts` - Shopping carts
- `cart_items` - Cart items
- `orders` - Customer orders
- `order_items` - Order line items
- `addresses` - Shipping addresses
- `reviews` - Product reviews
- `wishlist` - User wishlists
- `coupons` - Discount coupons

## Default Admin Account

After first run, you can manually create an admin account in the database or implement a data seeder.

## Troubleshooting

### Port 8080 already in use
Change the port in `application.yml`:
```yaml
server:
  port: 8081
```

### Database connection failed
- Ensure MySQL is running in XAMPP
- Check username/password in `application.yml`
- Verify MySQL is on port 3306

### JWT errors
- Ensure JWT_SECRET is set in `application.yml`
- Check token expiration settings

## Contributing

1. Create a feature branch
2. Implement changes with tests
3. Submit a pull request

## License

Private - All rights reserved
