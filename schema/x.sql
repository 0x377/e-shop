CREATE TABLE users (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),

    -- Basic Information
    fullname VARCHAR(150) NOT NULL,
    username VARCHAR(80) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(25) UNIQUE NULL,
    password VARCHAR(255) NOT NULL,

    -- User Role
    role ENUM(
        'SUPER_ADMIN',
        'ADMIN',
        'SELLER',
        'BUYER',
        'STAFF'
    ) DEFAULT 'BUYER',

    -- Profile
    avatar VARCHAR(500),
    gender ENUM('MALE','FEMALE','OTHER'),
    birth_date DATE,

    -- Account Status
    status ENUM(
        'ACTIVE',
        'INACTIVE',
        'SUSPENDED',
        'BANNED',
        'PENDING'
    ) DEFAULT 'ACTIVE',

    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,

    email_verified_at TIMESTAMP NULL,
    phone_verified_at TIMESTAMP NULL,

    -- Security
    failed_login_attempts INT DEFAULT 0,
    locked_until TIMESTAMP NULL,

    mfa_enabled BOOLEAN DEFAULT FALSE,
    mfa_secret VARCHAR(255),

    remember_token VARCHAR(255),

    last_login_at TIMESTAMP NULL,
    last_login_ip VARCHAR(45),

    current_device_id VARCHAR(255),

    timezone VARCHAR(100) DEFAULT 'UTC',
    language VARCHAR(50) DEFAULT 'en',

    preferences JSON,
    metadata JSON,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,

    INDEX idx_username(username),
    INDEX idx_email(email),
    INDEX idx_phone(phone),
    INDEX idx_role(role),
    INDEX idx_status(status),
    INDEX idx_last_login(last_login_at)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;



CREATE TABLE user_records (
    id CHAR(36) PRIMARY KEY DEFAULT(UUID()),
    user_id CHAR(36) NOT NULL,

    record_type ENUM(
        'SESSION',
        'ACCESS_TOKEN',
        'PASSWORD_RESET',
        'VERIFICATION_CODE',
        'DEVICE',
        'NOTIFICATION',
        'PASSWORD_HISTORY',
        'LOGIN_HISTORY',
        'AUDIT_LOG',
        'MFA_BACKUP',
        'API_TOKEN',
        'OTP',
        'ACTIVITY',
        'CUSTOM'
    ) NOT NULL,

    category VARCHAR(100),
    title VARCHAR(255),
    value VARCHAR(500),
    token VARCHAR(500),
    code VARCHAR(20),
    secret VARCHAR(500),
    hash VARCHAR(255),
    recipient VARCHAR(255),

    channel ENUM(
        'EMAIL',
        'SMS',
        'WHATSAPP',
        'APP',
        'SYSTEM',
        'WEB'
    ),

    purpose VARCHAR(100),
    device_id VARCHAR(255),
    device_name VARCHAR(255),

    device_type ENUM(
        'WEB',
        'ANDROID',
        'IOS',
        'DESKTOP'
    ),

    ip_address VARCHAR(45),
    user_agent TEXT,
    payload JSON,
    metadata JSON,
    permissions JSON,

    status ENUM(
        'ACTIVE',
        'PENDING',
        'USED',
        'REVOKED',
        'EXPIRED',
        'FAILED',
        'SUCCESS'
    ) DEFAULT 'ACTIVE',

    attempts INT DEFAULT 0,
    is_read BOOLEAN DEFAULT FALSE,
    is_used BOOLEAN DEFAULT FALSE,
    is_current BOOLEAN DEFAULT FALSE,
    expires_at TIMESTAMP NULL,
    last_used_at TIMESTAMP NULL,
    read_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL,

    INDEX idx_user(user_id),
    INDEX idx_type(record_type),
    INDEX idx_status(status),
    INDEX idx_token(token),
    INDEX idx_code(code),
    INDEX idx_device(device_id),
    INDEX idx_expire(expires_at),
    INDEX idx_created(created_at),

    CONSTRAINT fk_records_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

