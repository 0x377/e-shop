
-- Create visits table
CREATE TABLE visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    route TEXT,
    ip_address TEXT,
    user_agent TEXT,
    device_id TEXT,
    device_name TEXT,
    device_type ENUM('web', 'ios', 'android', 'desktop') DEFAULT 'web',
    browser TEXT,
    browser_version VARCHAR(50),
    is_mobile INTEGER,
    is_tablet INTEGER,
    is_desktop INTEGER,
    country TEXT,
    city TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),

    created_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(created_at) <= 20),
);

-- Create audit logs table
CREATE TABLE audit_logs (
    user_id TEXT NOT NULL CHECK (LENGTH(created_at) <= 36),

    action TEXT NOT NULL,
    resource_type TEXT,
    resource_id TEXT,
    old_values JSON,
    new_values JSON,
    ip_address TEXT,
    user_agent TEXT,

    created_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(created_at) <= 20),

    INDEX idx_audit_user(user_id),
    INDEX idx_audit_action(action),

    CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE SET NULL
);
