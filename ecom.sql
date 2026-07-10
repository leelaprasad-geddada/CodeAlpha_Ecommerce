CREATE DATABASE ecommerce;

USE ecommerce;

-- ==========================
-- USERS TABLE
-- ==========================

CREATE TABLE users (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    password VARCHAR(255) NOT NULL

);

-- ==========================
-- PRODUCTS TABLE
-- ==========================

CREATE TABLE products (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(150) NOT NULL,

    description TEXT,

    category VARCHAR(100),

    price DECIMAL(10,2),

    stock INT DEFAULT 0,

    image VARCHAR(255)

);

-- ==========================
-- ORDERS TABLE
-- ==========================

CREATE TABLE orders (

    id INT AUTO_INCREMENT PRIMARY KEY,

    customer_name VARCHAR(100),

    customer_email VARCHAR(100),

    total_amount DECIMAL(10,2),

    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

-- ==========================
-- SAMPLE PRODUCTS
-- ==========================

INSERT INTO products
(name,description,category,price,stock,image)

VALUES

('HP Laptop',
'15.6-inch Intel Core i5 Laptop with 16GB RAM and 512GB SSD',
'Electronics',
55000,
15,
'images/laptop.jpg'),

('Samsung Galaxy S24',
'Latest Samsung Smartphone with AMOLED Display',
'Mobiles',
69999,
20,
'images/mobile.jpg'),

('Boat Rockerz Headphones',
'Wireless Bluetooth Headphones with Deep Bass',
'Accessories',
2499,
50,
'images/headphones.jpg'),

('Apple Watch',
'Series 9 Smart Watch',
'Wearables',
39999,
10,
'images/watch.jpg'),

('Nike Running Shoes',
'Comfortable Sports Shoes',
'Footwear',
4999,
30,
'images/shoes.jpg'),

('Wooden Office Chair',
'Premium Wooden Chair',
'Furniture',
7999,
12,
'images/chair.jpg'),

('Dell Monitor',
'24-inch Full HD IPS Monitor',
'Electronics',
12999,
18,
'images/monitor.jpg'),

('Gaming Keyboard',
'RGB Mechanical Keyboard',
'Accessories',
3499,
25,
'images/keyboard.jpg'),

('Canon DSLR Camera',
'24MP Professional Camera',
'Cameras',
45999,
8,
'images/camera.jpg'),

('Sony Bluetooth Speaker',
'Portable Waterproof Speaker',
'Audio',
5999,
22,
'images/speaker.jpg');

