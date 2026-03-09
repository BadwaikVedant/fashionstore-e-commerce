-- ============================================
-- Insert Admin User for FashionStore
-- Email: admin@gmail.com
-- Password: admin123
-- ============================================

USE fashionstore_db;

-- Insert Admin User
-- Password 'admin123' is hashed using BCrypt
INSERT INTO users (
    email, 
    password, 
    first_name, 
    last_name, 
    phone, 
    role, 
    active, 
    email_verified,
    created_at,
    updated_at
) VALUES (
    'admin@gmail.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', -- admin123
    'Admin',
    'User',
    '+91 9999999999',
    'ADMIN',
    1,
    1,
    NOW(),
    NOW()
);

-- Verify admin user was created
SELECT id, email, first_name, last_name, role, active 
FROM users 
WHERE email = 'admin@gmail.com';
