
-- Create visits table
CREATE TABLE IF NOT EXISTS visits (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),

    route TEXT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    device_id VARCHAR(255) COMMENT 'For mobile device identification',
    device_name VARCHAR(255),
    device_type ENUM('web', 'ios', 'android', 'desktop') DEFAULT 'web',
    browser VARCHAR(100),
    browser_version VARCHAR(50),
    is_mobile BOOLEAN DEFAULT FALSE,
    is_tablet BOOLEAN DEFAULT FALSE,
    is_desktop BOOLEAN DEFAULT FALSE,
    country VARCHAR(100),
    city VARCHAR(100),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
