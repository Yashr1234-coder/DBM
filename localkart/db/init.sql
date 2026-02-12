CREATE DATABASE IF NOT EXISTS localkart;
USE localkart;

CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  password_hash VARCHAR(255),
  phone VARCHAR(20),
  role VARCHAR(30)
);

CREATE TABLE shop (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150),
  address VARCHAR(255),
  lat DOUBLE,
  lng DOUBLE,
  active BOOLEAN DEFAULT TRUE,
  owner_id BIGINT,
  CONSTRAINT fk_owner FOREIGN KEY (owner_id) REFERENCES users(id)
);

CREATE TABLE product (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200),
  category VARCHAR(100),
  price DOUBLE,
  stock INT,
  image_url VARCHAR(400),
  shop_id BIGINT,
  CONSTRAINT fk_shop FOREIGN KEY (shop_id) REFERENCES shop(id)
);

CREATE TABLE orders (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  total_amount DOUBLE,
  status VARCHAR(50),
  created_at DATETIME,
  customer_id BIGINT,
  shop_id BIGINT,
  CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES users(id),
  CONSTRAINT fk_order_shop FOREIGN KEY (shop_id) REFERENCES shop(id)
);

CREATE TABLE order_item (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  qty INT,
  price DOUBLE,
  product_id BIGINT,
  order_id BIGINT,
  CONSTRAINT fk_item_product FOREIGN KEY (product_id) REFERENCES product(id),
  CONSTRAINT fk_item_order FOREIGN KEY (order_id) REFERENCES orders(id)
);
