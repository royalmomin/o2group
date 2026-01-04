-- Master Database Schema for O2 Group
-- Usage: Import this file into phpMyAdmin or run 'source schema.sql' in MySQL CLI.
-- This script creates tables AND populates them with initial seed data.

CREATE DATABASE IF NOT EXISTS o2group_db;
USE o2group_db;

-- =======================================================
-- 1. COMPANIES
-- =======================================================
CREATE TABLE IF NOT EXISTS companies (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  short_description TEXT,
  full_description TEXT,
  image_url LONGTEXT,
  banner_url LONGTEXT,
  external_link VARCHAR(255),
  tags LONGTEXT,
  contact_phone VARCHAR(50),
  contact_email VARCHAR(100),
  contact_address TEXT
);

-- Seed Data for Companies
INSERT IGNORE INTO companies (id, name, slug, short_description, full_description, image_url, banner_url, external_link, tags, contact_phone, contact_email, contact_address) VALUES
('c1', 'Jeet Biri Mfg. Co. Pvt. Ltd.', 'jeet-biri', 'A legacy of quality and tradition in manufacturing since inception.', 'Jeet Biri Manufacturing Co. Pvt. Ltd. stands as a pillar of the O2 Group, delivering high-quality traditional products with a massive distribution network across the region. We are committed to sustainable practices and community welfare.', 'https://picsum.photos/seed/jeet/800/600', NULL, '', '["Manufacturing", "FMCG"]', '+91 3485 223344', 'info@jeetbiri.example.com', '12 Factory Lane, Aurangabad, West Bengal, 742201'),
('c2', 'O2 Industries Pvt. Ltd.', 'o2-tea', 'Premium tea sourcing and processing from the finest gardens.', 'O2 Industries brings the finest aroma and taste to your cup. Our tea estates utilize modern processing techniques while preserving the natural essence of the leaves. Certified organic and fair-trade compliant.', 'https://picsum.photos/seed/tea/800/600', NULL, '', '["Agriculture", "Beverage"]', '+91 354 225566', 'sales@o2tea.example.com', 'Tea Estate Rd, Darjeeling, West Bengal, 734101'),
('c3', 'The O2 Hospitals', 'o2-hospitals', 'State-of-the-art multi-specialty healthcare services.', 'Providing world-class healthcare with advanced medical technology and compassionate care. Our facilities include 24/7 emergency services, specialized surgical units, and wellness centers.', 'https://picsum.photos/seed/hospital/800/600', NULL, 'https://google.com', '["Healthcare", "Wellness"]', '+91 353 254321', 'emergency@o2hospitals.example.com', 'Sevoke Road, Siliguri, West Bengal, 734001'),
('c4', 'O2 Public School', 'o2-school', 'Shaping future leaders through holistic education.', 'O2 Public School offers a curriculum designed to foster critical thinking, creativity, and moral values. Equipped with smart classrooms, sports complexes, and science labs.', 'https://picsum.photos/seed/school/800/600', NULL, 'https://google.com', '["Education", "K-12"]', '+91 3512 267890', 'admissions@o2school.example.com', 'Knowledge Campus, Malda, West Bengal, 732101'),
('c5', 'O2 Chemicals', 'o2-chemical', 'Innovative chemical solutions for industrial applications.', 'O2 Chemical specializes in industrial solvents, polymers, and eco-friendly chemical solutions serving the textile and manufacturing sectors.', 'https://picsum.photos/seed/chem/800/600', NULL, 'https://google.com', '["Industrial", "Chemicals"]', '+91 3224 252525', 'contact@o2chemical.example.com', 'Industrial Park, Haldia, West Bengal, 721602');


-- =======================================================
-- 2. JOBS
-- =======================================================
CREATE TABLE IF NOT EXISTS jobs (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(255),
  department VARCHAR(100),
  company_name VARCHAR(255),
  location VARCHAR(100),
  type VARCHAR(50),
  posted_date VARCHAR(50),
  description TEXT,
  requirements LONGTEXT,
  responsibilities LONGTEXT
);

-- Seed Data for Jobs
INSERT IGNORE INTO jobs (id, title, department, company_name, location, type, posted_date, description, requirements, responsibilities) VALUES
('j1', 'Senior Production Manager', 'Manufacturing', 'Jeet Biri Mfg. Co. Pvt. Ltd.', 'Kolkata, WB', 'Full-time', '2023-10-15', 'We are looking for an experienced Production Manager to oversee our manufacturing operations.', '["Bachelor’s degree in Industrial Management", "10+ years of experience"]', '["Oversee daily manufacturing", "Implement quality control"]'),
('j2', 'Tea Taster & Blender', 'Quality Control', 'O2 Industries Pvt. Ltd.', 'Darjeeling, WB', 'Contract', '2023-10-20', 'Expert tea taster required for our premium Darjeeling blend selection.', '["Certified Tea Taster", "5+ years of experience"]', '["Taste and evaluate tea samples", "Create new blends"]'),
('j3', 'Head Nurse', 'Nursing', 'The O2 Hospitals', 'Siliguri, WB', 'Full-time', '2023-10-22', 'Leading the nursing staff in our new critical care unit.', '["B.Sc Nursing", "8+ years experience"]', '["Manage nursing staff", "Ensure compliance"]');


-- =======================================================
-- 3. MD PROFILE (Moved above Applicants as requested)
-- =======================================================
CREATE TABLE IF NOT EXISTS md_profile (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  title VARCHAR(255),
  image_url LONGTEXT,
  memorial_message TEXT,
  quote TEXT,
  is_visible TINYINT
);

-- Seed Data for MD Profile
INSERT IGNORE INTO md_profile (id, name, title, image_url, memorial_message, quote, is_visible) VALUES
(1, 'Late Shri Anant Sharma', 'Founder & Managing Director', 'https://picsum.photos/id/1005/600/800', 'A visionary leader whose legacy of compassion, integrity, and innovation continues to guide the O2 Group family every day.', 'Success is not just about growing wealth, but about growing people and communities together.', 1);


-- =======================================================
-- 4. APPLICANTS
-- =======================================================
CREATE TABLE IF NOT EXISTS applicants (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  applied_for VARCHAR(255),
  company_name VARCHAR(255),
  status VARCHAR(50),
  applied_date VARCHAR(50),
  resume_url TEXT
);

-- =======================================================
-- 5. INQUIRIES
-- =======================================================
CREATE TABLE IF NOT EXISTS inquiries (
  id VARCHAR(50) PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(100),
  message TEXT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
