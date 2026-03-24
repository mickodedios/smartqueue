CREATE DATABASE IF NOT EXISTS smart_queue;
USE smart_queue;

CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS global_queue (
    id INT AUTO_INCREMENT PRIMARY KEY,
    current_serving_number INT NOT NULL DEFAULT 0,
    latest_generated_number INT NOT NULL DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    queue_number INT NOT NULL,
    served_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT IGNORE INTO admin_users (id, username, password_hash) VALUES (1, 'admin', 'admin123');
INSERT IGNORE INTO global_queue (id, current_serving_number, latest_generated_number) VALUES (1, 0, 0);
