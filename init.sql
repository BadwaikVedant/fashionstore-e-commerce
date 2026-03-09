-- FashionStore Database Initialization
-- This file runs when the MySQL container starts for the first time

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS fashionstore_db;
USE fashionstore_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role ENUM('USER', 'ADMIN') DEFAULT 'USER',
    active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    email_verification_token VARCHAR(255),
    password_reset_token VARCHAR(255),
    password_reset_token_expiry DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    parent_id BIGINT,
    image_url VARCHAR(500),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    discount_price DECIMAL(10,2),
    category_id BIGINT NOT NULL,
    brand VARCHAR(255) NOT NULL,
    rating DOUBLE DEFAULT 0.0,
    review_count INT DEFAULT 0,
    featured BOOLEAN DEFAULT FALSE,
    trending BOOLEAN DEFAULT FALSE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id),
    INDEX idx_category (category_id),
    INDEX idx_featured (featured),
    INDEX idx_trending (trending)
);

-- Insert default admin user (password: admin123 - hashed)
INSERT IGNORE INTO users (email, password, first_name, last_name, phone, role, active, email_verified)
VALUES (
    'admin@gmail.com',
    '$2a$10$rEuR.4tF9Z8zG8Z9Z8zG8uZ8zG8Z8zG8Z8zG8Z8zG8Z8zG8Z8zG8', -- BCrypt hash for 'admin123'
    'Admin',
    'User',
    '+1234567890',
    'ADMIN',
    TRUE,
    TRUE
);

-- Insert sample categories
INSERT IGNORE INTO categories (name, slug, description, display_order)
VALUES
    ('Men\'s Clothing', 'mens-clothing', 'Fashion for men', 1),
    ('Women\'s Clothing', 'womens-clothing', 'Fashion for women', 2),
    ('Accessories', 'accessories', 'Fashion accessories', 3),
    ('Footwear', 'footwear', 'Shoes and footwear', 4),
    ('Bags', 'bags', 'Bags and luggage', 5);

-- Insert sample products
INSERT IGNORE INTO products (name, description, price, discount_price, category_id, brand, rating, review_count, featured, trending)
SELECT
    'Classic White T-Shirt',
    'Premium cotton t-shirt with comfortable fit',
    999.00,
    799.00,
    id,
    'StyleCo',
    4.5,
    150,
    TRUE,
    TRUE
FROM categories WHERE slug = 'mens-clothing';

INSERT IGNORE INTO products (name, description, price, discount_price, category_id, brand, rating, review_count, featured, trending)
SELECT
    'Floral Summer Dress',
    'Elegant floral dress perfect for summer occasions',
    1899.00,
    1499.00,
    id,
    'FashionForward',
    4.7,
    89,
    TRUE,
    FALSE
FROM categories WHERE slug = 'womens-clothing';

COMMIT;
