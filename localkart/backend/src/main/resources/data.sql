INSERT INTO users (id,name,email,password_hash,phone,role) VALUES (1,'Admin','admin@localkart.com','$2a$10$7s...', '9999999999','ADMIN');
-- Note: password hash sample for 'password' if using BCrypt
INSERT INTO users (name,email,password_hash,phone,role) VALUES ('ShopOwner','owner@shop.com','$2a$10$7s...','8888888888','SHOP_OWNER');
INSERT INTO shop (name,address,owner_id,active) VALUES ('MyKirana','Near College','2',true);
INSERT INTO product (name,category,price,stock,shop_id) VALUES ('Milk','Dairy',45.0,50,1);
