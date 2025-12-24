-- ================================================
-- Enquiry Management System - Multi-Database Schema
-- ================================================
-- This script creates 8 separate databases (schemas), one for each company
-- Run this entire script in your MySQL Workbench
-- 
-- MySQL Connection Details:
-- Host: localhost
-- Port: 3306
-- Username: root
-- Password: SnOwDrOp@123456
-- ================================================

-- ====================
-- CREATE ALL DATABASES
-- ====================

CREATE DATABASE IF NOT EXISTS ttworld;
CREATE DATABASE IF NOT EXISTS thamizhan_matrimony;
CREATE DATABASE IF NOT EXISTS talenttechmanufacturing;
CREATE DATABASE IF NOT EXISTS tt_event;
CREATE DATABASE IF NOT EXISTS tt_recruiters;
CREATE DATABASE IF NOT EXISTS bookings;
CREATE DATABASE IF NOT EXISTS e_savai;
CREATE DATABASE IF NOT EXISTS print_copies;

-- ==============================
-- CREATE ENQUIRIES TABLE IN EACH DATABASE
-- ==============================

-- TT World Database
USE ttworld;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Thamizhan Matrimony Database
USE thamizhan_matrimony;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Talent Tech Manufacturing Database
USE talenttechmanufacturing;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- TT Event Database
USE tt_event;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- TT Recruiters Database
USE tt_recruiters;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bookings Database
USE bookings;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- E-Savai Database
USE e_savai;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Print Copies Database
USE print_copies;
CREATE TABLE IF NOT EXISTS enquiries (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  subject VARCHAR(500) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'processing', 'succeeded', 'cancelled') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==============================
-- INSERT SAMPLE DATA (OPTIONAL)
-- ==============================

-- TT World Sample Data
USE ttworld;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400001', 'John Doe', 'john.doe@example.com', '+1-555-0101', 'General Inquiry', 'I would like to know more about TT World services.', 'new'),
('1735038400002', 'Sarah Wilson', 'sarah.w@example.com', '+1-555-0102', 'Partnership', 'Interested in business partnership opportunities.', 'processing');

-- Thamizhan Matrimony Sample Data
USE thamizhan_matrimony;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400003', 'Rajesh Kumar', 'rajesh.k@example.com', '+91-98765-43210', 'Matrimony Service', 'Looking for matrimony services for my family.', 'new'),
('1735038400004', 'Priya Sharma', 'priya.s@example.com', '+91-98765-43211', 'Profile Registration', 'Want to register my profile.', 'succeeded');

-- Talent Tech Manufacturing Sample Data
USE talenttechmanufacturing;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400005', 'Michael Chen', 'michael.c@example.com', '+1-555-0103', 'Manufacturing Quote', 'Need a quote for bulk manufacturing.', 'processing'),
('1735038400006', 'Lisa Anderson', 'lisa.a@example.com', '+1-555-0104', 'Product Details', 'Requesting product specifications.', 'new');

-- TT Event Sample Data
USE tt_event;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400007', 'David Brown', 'david.b@example.com', '+1-555-0105', 'Corporate Event', 'Planning a corporate event for 200 people.', 'succeeded'),
('1735038400008', 'Emma Davis', 'emma.d@example.com', '+1-555-0106', 'Wedding Event', 'Wedding event planning inquiry.', 'processing');

-- TT Recruiters Sample Data
USE tt_recruiters;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400009', 'Robert Taylor', 'robert.t@example.com', '+1-555-0107', 'Job Recruitment', 'Need to hire 5 software developers.', 'new'),
('1735038400010', 'Jennifer Lee', 'jennifer.l@example.com', '+1-555-0108', 'HR Consulting', 'Looking for HR consulting services.', 'processing');

-- Bookings Sample Data
USE bookings;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400011', 'Mark Johnson', 'mark.j@example.com', '+1-555-0109', 'Venue Booking', 'Need to book a venue for next month.', 'new');

-- E-Savai Sample Data
USE e_savai;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400012', 'Arun Patel', 'arun.p@example.com', '+91-98765-43212', 'E-Savai Service', 'Inquiry about e-savai services.', 'new');

-- Print Copies Sample Data
USE print_copies;
INSERT INTO enquiries (id, name, email, phone, subject, message, status) VALUES
('1735038400013', 'Susan White', 'susan.w@example.com', '+1-555-0110', 'Bulk Printing', 'Need 1000 copies printed urgently.', 'processing');

-- ================================================
-- VERIFY ALL DATABASES
-- ================================================

-- Check all databases and tables
SHOW DATABASES;

-- Count enquiries in each database
SELECT 'ttworld' as database_name, COUNT(*) as total_enquiries FROM ttworld.enquiries
UNION ALL
SELECT 'thamizhan_matrimony', COUNT(*) FROM thamizhan_matrimony.enquiries
UNION ALL
SELECT 'talenttechmanufacturing', COUNT(*) FROM talenttechmanufacturing.enquiries
UNION ALL
SELECT 'tt_event', COUNT(*) FROM tt_event.enquiries
UNION ALL
SELECT 'tt_recruiters', COUNT(*) FROM tt_recruiters.enquiries
UNION ALL
SELECT 'bookings', COUNT(*) FROM bookings.enquiries
UNION ALL
SELECT 'e_savai', COUNT(*) FROM e_savai.enquiries
UNION ALL
SELECT 'print_copies', COUNT(*) FROM print_copies.enquiries;

-- ================================================
-- Database setup complete!
-- All 8 databases created with enquiries tables
-- ================================================
