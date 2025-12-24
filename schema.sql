-- ===============================
-- MASTER SQL FOR ENQUIRY SYSTEM
-- ===============================

-- 1️⃣ Create all company databases
CREATE DATABASE IF NOT EXISTS ttworld;
CREATE DATABASE IF NOT EXISTS talenttechmanufacturing;
CREATE DATABASE IF NOT EXISTS tt_event;
CREATE DATABASE IF NOT EXISTS thamizhan_matrimony;
CREATE DATABASE IF NOT EXISTS tt_recruiters;
CREATE DATABASE IF NOT EXISTS bookings;
CREATE DATABASE IF NOT EXISTS e_savai;
CREATE DATABASE IF NOT EXISTS print_copies;

-- 2️⃣ Table structure (same for all)
-- ==================================

-- TT WORLD
USE ttworld;
CREATE TABLE IF NOT EXISTS enquiries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new','processing','succeeded','cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- TALENT TECH MANUFACTURING
USE talenttechmanufacturing;
CREATE TABLE IF NOT EXISTS enquiries LIKE ttworld.enquiries;

-- TT EVENT
USE tt_event;
CREATE TABLE IF NOT EXISTS enquiries LIKE ttworld.enquiries;

-- THAMIZHAN MATRIMONY
USE thamizhan_matrimony;
CREATE TABLE IF NOT EXISTS enquiries LIKE ttworld.enquiries;

-- TT RECRUITERS
USE tt_recruiters;
CREATE TABLE IF NOT EXISTS enquiries LIKE ttworld.enquiries;

-- BOOKINGS
USE bookings;
CREATE TABLE IF NOT EXISTS enquiries LIKE ttworld.enquiries;

-- E-SAVAI
USE e_savai;
CREATE TABLE IF NOT EXISTS enquiries LIKE ttworld.enquiries;

-- PRINT COPIES
USE print_copies;
CREATE TABLE IF NOT EXISTS enquiries LIKE ttworld.enquiries;

-- ===============================
-- OPTIONAL SAMPLE DATA
-- ===============================

USE ttworld;
INSERT INTO enquiries (name,email,phone,subject,message,status) VALUES
('John Smith','john@example.com','9876543210','Demo Request','Need demo','new'),
('Sarah Johnson','sarah@example.com','9876543222','Pricing','Pricing details','processing');
