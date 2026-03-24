# Bakery Management System - Database Design

## 1) Database Engine
- Engine: MySQL 8+
- ORM in project: Sequelize
- Database name: bakery_db

## 2) Core Entities (Current Project)
- users
- products
- orders
- reviews

These tables match the current models in the backend and can be generated through Sequelize sync.

## 3) ER Relationship Overview
- One user can have many orders.
- One user can have many reviews.
- One product can have many reviews.
- One order currently stores line items in a JSON column (items), not in a separate order_items table.

## 4) Physical Schema (Current-Compatible SQL)
~~~sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category ENUM('Cake','Pastry','Brownie','Savoury','Gifting') NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  weight VARCHAR(100) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  dietary_type ENUM('Veg','Non-Veg','Eggless') NOT NULL,
  is_bestseller BOOLEAN NOT NULL DEFAULT FALSE,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_products_category (category),
  INDEX idx_products_dietary (dietary_type),
  INDEX idx_products_bestseller (is_bestseller)
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  status ENUM('Pending','Success','Failed') NOT NULL DEFAULT 'Pending',
  fulfillment_type ENUM('Delivery','Pickup','Dine-In') NOT NULL,
  items JSON NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (userId) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_orders_user_created (userId, createdAt),
  INDEX idx_orders_status (status)
);

CREATE TABLE reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  productId INT NOT NULL,
  rating TINYINT NOT NULL,
  comment TEXT NULL,
  status ENUM('Pending','Approved','Rejected') NOT NULL DEFAULT 'Pending',
  reply TEXT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_reviews_rating CHECK (rating >= 1 AND rating <= 5),
  CONSTRAINT fk_reviews_user FOREIGN KEY (userId) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_reviews_product FOREIGN KEY (productId) REFERENCES products(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  INDEX idx_reviews_product_status (productId, status),
  INDEX idx_reviews_user (userId)
);
~~~

## 5) Recommended Normalized Upgrade (For Better Reporting)
Current orders.items JSON is easy to implement but harder for analytics and joins.
For scale, add order_items.

~~~sql
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  orderId INT NOT NULL,
  productId INT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  line_total DECIMAL(10,2) NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_order_items_order FOREIGN KEY (orderId) REFERENCES orders(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_order_items_product FOREIGN KEY (productId) REFERENCES products(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_order_items_order (orderId),
  INDEX idx_order_items_product (productId)
);
~~~

If you adopt this, keep items JSON temporarily for backward compatibility, then remove it after frontend and API migration.

## 6) Suggested Future Optional Tables
- addresses: if you support full delivery address book.
- payments: if you integrate gateway transaction tracking.
- cart_items: if you want server-side persistent cart.

## 7) Data Rules
- users.email must be unique.
- reviews.rating range is 1 to 5.
- reviews should optionally be unique per (userId, productId) if one review per user per product is desired.
- order total should be computed from line items (when normalized).

## 8) Sequelize Model Alignment Notes
- Keep table names pluralized to match Sequelize defaults.
- Use DECIMAL(10,2) for money fields (price, total_price) to avoid float rounding issues.
- Keep enum values exactly aligned between backend validation and DB enum values.
