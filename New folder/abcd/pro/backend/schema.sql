CREATE DATABASE IF NOT EXISTS leave_app;
USE leave_app;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'EMPLOYEE',
  manager_id BIGINT DEFAULT NULL,
  paid_leave_balance INT NOT NULL DEFAULT 10,
  sick_leave_balance INT NOT NULL DEFAULT 5,
  casual_leave_balance INT NOT NULL DEFAULT 3
);

CREATE TABLE IF NOT EXISTS leave_requests (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  requester_id BIGINT NOT NULL,
  manager_id BIGINT DEFAULT NULL,
  leave_type VARCHAR(50) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason VARCHAR(800),
  status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  created_at DATETIME NOT NULL,
  FOREIGN KEY (requester_id) REFERENCES users(id),
  FOREIGN KEY (manager_id) REFERENCES users(id)
);

INSERT IGNORE INTO users (id, name, email, password, role, manager_id, paid_leave_balance, sick_leave_balance, casual_leave_balance)
VALUES
  (1, 'Raj Manager', 'manager@example.com', 'manager123', 'MANAGER', NULL, 20, 10, 5),
  (2, 'Priya Employee', 'employee@example.com', 'employee123', 'EMPLOYEE', 1, 10, 5, 3);

INSERT IGNORE INTO leave_requests (id, requester_id, manager_id, leave_type, start_date, end_date, reason, status, created_at)
VALUES
  (1, 2, 1, 'PAID', '2026-06-10', '2026-06-12', 'Family event', 'PENDING', NOW());
