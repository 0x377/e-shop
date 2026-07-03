
-- Create users table
CREATE TABLE users (
  id TEXT PRIMARY KEY CHECK (LENGTH(id) <= 36),

  fullname TEXT NOT NULL CHECK (LENGTH(fullname) <= 64),
  username TEXT NOT NULL UNIQUE CHECK (LENGTH(username) <= 64),
  email TEXT NOT NULL UNIQUE CHECK (LENGTH(email) <= 255),
  password TEXT NOT NULL CHECK (LENGTH(password) <= 255),
  role TEXT NOT NULL DEFAULT 'BUYER' CHECK (role IN ('ADMIN','SELLER','BUYER')) AND (LENGTH(role) <= 6),
  active INTEGER NOT NULL,
  email_verified_at TEXT NULL CHECK (LENGTH(email_verified_at) <= 20),
  password_changed_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(password_changed_at) <= 20),
  last_login_at TEXT NULL CHECK (LENGTH(last_login_at) <= 20),

  created_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(created_at) <= 20),
  updated_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(updated_at) <= 20)
);

CREATE INDEX idx_username ON users (username);
CREATE INDEX idx_email ON users (email);
CREATE INDEX idx_active ON users (active);

-- Create user access token table
CREATE TABLE user_access_tokens (
  user_id TEXT NOT NULL CHECK (LENGTH(id) <= 36),

  name TEXT NOT NULL,
  token TEXT UNIQUE NOT NULL CHECK (LENGTH(token) <= 255),
  expires_at TEXT NOT NULL CHECK (LENGTH(expires_at) <= 20),

  created_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(created_at) <= 20),

  CONSTRAINT fk_uat_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE INDEX idx_uat_user_id ON user_access_tokens (user_id);
CREATE INDEX idx_uat_token ON user_access_tokens (token);
CREATE INDEX idx_uat_is_revoked ON user_access_tokens (is_revoked);

-- Create verification codes table
CREATE TABLE codes (
  user_id TEXT NOT NULL CHECK (LENGTH(id) <= 36),

  code TEXT NOT NULL CHECK (LENGTH(code) == 6),
  expires_at TEXT NOT NULL CHECK (LENGTH(expires_at) <= 20),
  is_used INTEGER NULL,
  used_at TEXT NULL CHECK (LENGTH(used_at) <= 20),

  created_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(created_at) <= 20),

  CONSTRAINT fk_vc_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE INDEX idx_vc_user ON verification_codes (user_id);
CREATE INDEX idx_vc_code ON verification_codes (code);
CREATE INDEX idx_vc_expires_at ON verification_codes (expires_at);
