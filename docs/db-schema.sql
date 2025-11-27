CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  role ENUM('ADMIN','ORGANIZER','VENDOR','GUEST') NOT NULL,
  first_name VARCHAR(80) NOT NULL,
  last_name VARCHAR(80),
  email VARCHAR(120) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  status ENUM('ACTIVE','INACTIVE') DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  organizer_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  type VARCHAR(80),
  location VARCHAR(200),
  start_date DATETIME NOT NULL,
  end_date DATETIME,
  description TEXT,
  status ENUM('PLANNED','ONGOING','COMPLETED','CANCELLED') DEFAULT 'PLANNED',
  budget DECIMAL(12,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (organizer_id) REFERENCES users(id)
);

CREATE TABLE vendors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  name VARCHAR(150) NOT NULL,
  service_type VARCHAR(120),
  contact_email VARCHAR(120),
  contact_phone VARCHAR(20),
  rating DECIMAL(2,1),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE event_vendors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  vendor_id INT NOT NULL,
  contract_amount DECIMAL(12,2),
  status ENUM('REQUESTED','CONFIRMED','REJECTED') DEFAULT 'REQUESTED',
  notes TEXT,
  FOREIGN KEY (event_id) REFERENCES events(id),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id)
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  assignee_id INT,
  priority ENUM('LOW','MEDIUM','HIGH') DEFAULT 'MEDIUM',
  status ENUM('TODO','IN_PROGRESS','DONE') DEFAULT 'TODO',
  due_date DATE,
  FOREIGN KEY (event_id) REFERENCES events(id),
  FOREIGN KEY (assignee_id) REFERENCES users(id)
);

CREATE TABLE guests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(120),
  phone VARCHAR(20),
  rsvp_status ENUM('INVITED','CONFIRMED','DECLINED','CHECKED_IN') DEFAULT 'INVITED',
  FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE budgets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  event_id INT NOT NULL,
  category VARCHAR(80),
  allocated_amount DECIMAL(12,2),
  spent_amount DECIMAL(12,2) DEFAULT 0,
  FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  budget_id INT NOT NULL,
  description VARCHAR(200),
  amount DECIMAL(12,2) NOT NULL,
  expense_date DATE NOT NULL,
  FOREIGN KEY (budget_id) REFERENCES budgets(id)
);

CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  type VARCHAR(80),
  message TEXT NOT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
