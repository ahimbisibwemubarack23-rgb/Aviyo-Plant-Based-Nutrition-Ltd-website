-- Aviyo Database Schema for InfinityFree Deployment
-- Database: if0_39491037_db

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50),
    description TEXT,
    image_url VARCHAR(255),
    specs TEXT,
    sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS blog_posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT,
    content TEXT,
    author VARCHAR(100),
    image_url VARCHAR(255),
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    url VARCHAR(255) NOT NULL,
    caption VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS careers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    job_type VARCHAR(50),
    location VARCHAR(100),
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    type ENUM('General', 'Partnership', 'Career', 'Consultation') DEFAULT 'General',
    message TEXT,
    status ENUM('New', 'Read', 'Archived') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Data
INSERT IGNORE INTO users (username, password, email) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin@aviyo.com');

INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES 
('site_name', 'Aviyo Plant-Based Nutrition Ltd'),
('hero_title', 'Plant-Based Milk Built for Africa'),
('hero_subtitle', 'Aviyo is revolutionizing Ugandan food systems through sustainable, enzyme-enhanced nutrition.'),
('contact_email', 'info@aviyo.com'),
('contact_phone', '+256 700 850 000'),
('contact_address', 'Plot 12, Enterprise Road, Kampala, Uganda'),
('partnership_title', 'Collaborating for a Healthier Africa'),
('partnership_subtitle', 'Join our ecosystem of NGOs, researchers, and investors to scale sustainable plant-based nutrition.');
