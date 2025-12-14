INSERT INTO useraccount (id, email, name, address, phone) VALUES (1, 'demo@example.com', 'Demo User', '123 Main St', '555-0000') ON DUPLICATE KEY UPDATE email=email;

INSERT INTO restaurant (id, name, description, address, phone) VALUES (1, 'Pasta Palace', 'Fresh pasta and sauces', '10 Olive Rd', '555-1111') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO restaurant (id, name, description, address, phone) VALUES (2, 'Sushi Central', 'Classic and modern sushi', '22 Ocean Ave', '555-2222') ON DUPLICATE KEY UPDATE name=name;

INSERT INTO menuitem (id, name, description, price, restaurant_id) VALUES (1, 'Spaghetti Bolognese', 'Rich beef ragu', 12.99, 1) ON DUPLICATE KEY UPDATE name=name;
INSERT INTO menuitem (id, name, description, price, restaurant_id) VALUES (2, 'Fettuccine Alfredo', 'Creamy parmesan sauce', 11.49, 1) ON DUPLICATE KEY UPDATE name=name;
INSERT INTO menuitem (id, name, description, price, restaurant_id) VALUES (3, 'California Roll', 'Crab, avocado, cucumber', 8.99, 2) ON DUPLICATE KEY UPDATE name=name;
INSERT INTO menuitem (id, name, description, price, restaurant_id) VALUES (4, 'Salmon Nigiri', 'Fresh salmon over rice', 9.49, 2) ON DUPLICATE KEY UPDATE name=name;




