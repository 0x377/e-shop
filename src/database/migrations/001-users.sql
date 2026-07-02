
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,

  fullname TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,

  role TEXT NOT NULL DEFAULT 'BUYER'
    CHECK (role IN ('ADMIN','SELLER','BUYER')),

  email_verified_at TEXT NULL,
  active INTEGER NOT NULL,
  last_login_at TEXT NULL,

  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_username ON users (username);
CREATE INDEX IF NOT EXISTS idx_email ON users (email);
CREATE INDEX IF NOT EXISTS idx_active ON users (active);

CREATE TRIGGER IF NOT EXISTS update_users_updated_at
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
  UPDATE users
  SET updated_at = datetime('now')
  WHERE id = OLD.id;
END;

-- Create password reset token table
CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,

  token TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  is_used INTEGER DEFAULT 0,
  used_at TEXT NULL,

  created_at TEXT DEFAULT (datetime('now')),

  CONSTRAINT fk_password_user
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_pr_user_id ON password_reset_tokens (user_id);
CREATE INDEX IF NOT EXISTS idx_pr_token ON password_reset_tokens (token);
CREATE INDEX IF NOT EXISTS idx_pr_expires_at ON password_reset_tokens (expires_at);






