CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  phone_number VARCHAR(20) UNIQUE NOT NULL,
  plan VARCHAR(20),
  expires_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  amount INT,
  transaction_id VARCHAR(50),
  received_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE plans (
  amount INT PRIMARY KEY,
  name VARCHAR(20),
  speed VARCHAR(20),
  days INT
);

-- Optional pre-fill
INSERT INTO plans (amount, name, speed, days) VALUES
(2000, '3Mbps', '3 Mbps', 30),
(5000, '7Mbps', '7 Mbps', 30);

