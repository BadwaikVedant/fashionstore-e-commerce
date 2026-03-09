# FashionStore Database

Professional MySQL database schema for FashionStore e-commerce platform.

## Database Setup for XAMPP

### Step 1: Start XAMPP

1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL** services
3. Click **Admin** button next to MySQL (opens phpMyAdmin)

### Step 2: Create Database

**Option A: Using phpMyAdmin (Recommended)**

1. Open phpMyAdmin (http://localhost/phpmyadmin)
2. Click on "SQL" tab
3. Copy the entire content from `schema.sql`
4. Paste it into the SQL query box
5. Click "Go" to execute

**Option B: Using MySQL Command Line**

```bash
# Open MySQL command line from XAMPP
mysql -u root -p

# Run the schema file
source C:/Users/vedan/Documents/My Projects/FashionStore/database/schema.sql
```

### Step 3: Verify Database

Check that the database `fashionstore_db` has been created with all tables:

```sql
USE fashionstore_db;
SHOW TABLES;
```

You should see 14 tables:
- users
- categories
- products
- product_images
- product_variants
- carts
- cart_items
- addresses
- orders
- order_items
- reviews
- wishlist
- coupons

## Database Schema Overview

### Core Tables

#### 1. **users**
Stores user account information including authentication details.
- Primary authentication table
- Supports USER and ADMIN roles
- Email verification and password reset functionality

#### 2. **categories**
Product categorization with hierarchical support.
- Supports parent-child relationships
- SEO-friendly slugs
- Display ordering

#### 3. **products**
Main product catalog.
- Full product information
- Pricing with discount support
- Rating and review counts
- Featured/trending flags
- Full-text search enabled

#### 4. **product_images**
Product image URLs with primary image designation.

#### 5. **product_variants**
Size and color variants with individual stock tracking.
- Unique SKU for each variant
- Stock management
- Additional pricing per variant

### Shopping Tables

#### 6. **carts**
User shopping carts with calculated totals.

#### 7. **cart_items**
Individual items in shopping carts.

#### 8. **addresses**
User shipping and billing addresses.
- Multiple addresses per user
- Default address support

### Order Tables

#### 9. **orders**
Customer orders with complete order information.
- Order status tracking
- Payment status
- Shipping details
- Order number generation

#### 10. **order_items**
Line items in orders (snapshot of products at purchase time).

### Engagement Tables

#### 11. **reviews**
Product reviews and ratings.
- 1-5 star rating system
- Verified purchase flag
- Helpful count

#### 12. **wishlist**
User product wishlists.

### Marketing Tables

#### 13. **coupons**
Discount coupons with usage tracking.
- Percentage or fixed discount
- Usage limits
- Date range validity
- Minimum order value

## Indexes and Performance

The schema includes strategic indexes for optimal performance:

- **Primary Keys**: All tables have auto-incrementing BIGINT primary keys
- **Foreign Keys**: Proper relationships with CASCADE/RESTRICT rules
- **Indexes**: On frequently queried columns (email, status, dates)
- **Unique Indexes**: On unique fields (email, SKU, order_number)
- **Full-Text Index**: On products for search functionality

## Data Integrity

### Constraints
- NOT NULL constraints on required fields
- CHECK constraints for data validation
- UNIQUE constraints to prevent duplicates
- Foreign key constraints for referential integrity

### Cascading Rules
- **CASCADE**: Delete related records (cart_items, order_items)
- **RESTRICT**: Prevent deletion if referenced (products in orders)
- **SET NULL**: Set to null if parent deleted (category parent)

## Default Admin Account

After running the schema, you need to create an admin account.

### Create Admin User

```sql
-- Generate BCrypt hash for password "Admin@123"
-- Use online tool or Spring Boot to generate hash

INSERT INTO users (
    email, 
    password, 
    first_name, 
    last_name, 
    phone, 
    role, 
    active, 
    email_verified
) VALUES (
    'admin@fashionstore.com',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password: Admin@123
    'Admin',
    'User',
    '+91 9999999999',
    'ADMIN',
    TRUE,
    TRUE
);
```

**Login Credentials:**
- Email: admin@fashionstore.com
- Password: Admin@123

## Sample Data

The schema includes sample data for:
- 1 Admin user
- 4 Categories (Men, Women, Kids, Accessories)
- 4 Sample products

You can add more sample data as needed.

## Backup and Restore

### Backup Database

```bash
mysqldump -u root -p fashionstore_db > backup.sql
```

### Restore Database

```bash
mysql -u root -p fashionstore_db < backup.sql
```

## Database Maintenance

### View Table Sizes

```sql
SELECT 
    table_name AS 'Table',
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)'
FROM information_schema.TABLES
WHERE table_schema = 'fashionstore_db'
ORDER BY (data_length + index_length) DESC;
```

### Optimize Tables

```sql
OPTIMIZE TABLE users, products, orders;
```

### Check Table Status

```sql
CHECK TABLE users, products, orders;
```

## Security Considerations

1. **Password Hashing**: All passwords are BCrypt hashed
2. **SQL Injection**: Use parameterized queries (handled by JPA)
3. **Access Control**: Role-based access in application layer
4. **Data Validation**: CHECK constraints at database level

## Troubleshooting

### Error: Table already exists
Drop the database and recreate:
```sql
DROP DATABASE IF EXISTS fashionstore_db;
```
Then run schema.sql again.

### Error: Foreign key constraint fails
Ensure you're inserting data in the correct order:
1. Users
2. Categories
3. Products
4. Product variants/images
5. Addresses
6. Carts/Orders

### Error: Access denied
Check MySQL user permissions:
```sql
GRANT ALL PRIVILEGES ON fashionstore_db.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

## Connection String

For Spring Boot application.yml:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/fashionstore_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
    username: root
    password: your_password
```

## Support

For database-related issues:
1. Check XAMPP MySQL logs
2. Verify table structure with `DESCRIBE table_name`
3. Check foreign key relationships
4. Review application logs for SQL errors
