-- Add image_url columns to products and categories tables
ALTER TABLE products ADD COLUMN image_url VARCHAR(500);
ALTER TABLE categories ADD COLUMN image_url VARCHAR(500);

-- Update existing products with default images
UPDATE products SET image_url = 'default-product.jpg' WHERE image_url IS NULL;
UPDATE categories SET image_url = 'default-category.jpg' WHERE image_url IS NULL;
