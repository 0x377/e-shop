
-- Create categories table
CREATE TABLE categories (
  id TEXT PRIMARY KEY CHECK (LENGTH(id) <= 36),

  name TEXT NOT NULL CHECK (LENGTH(name) <= 255),
  active INTEGER NOT NULL,

  created_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(created_at) = 19),
  updated_at TEXT DEFAULT (datetime('now')) CHECK (LENGTH(updated_at) <= 20)
);

CREATE INDEX idx_c_category_id ON categories (id);
CREATE INDEX idx_c_name_active ON categories (name, active);
CREATE INDEX idx_c_created_at ON categories (created_at);

-- Create products table
CREATE TABLE products (
  id TEXT PRIMARY KEY
    CHECK (LENGTH(id) <= 36),

  user_id TEXT NOT NULL
    REFERENCES users(id),

  category_id TEXT NOT NULL
    REFERENCES categories(id),

  name TEXT NOT NULL
    CHECK (LENGTH(name) <= 255),

  description TEXT
    CHECK (description IS NULL OR LENGTH(description) <= 512),

  price REAL NOT NULL
    CHECK (price >= 0),

  stock INTEGER NOT NULL DEFAULT 0
    CHECK (stock >= 0),

  active INTEGER NOT NULL DEFAULT 1
    CHECK (active IN (0, 1)),

  created_at TEXT NOT NULL
    DEFAULT (datetime('now'))
    CHECK (LENGTH(created_at) = 19),

  updated_at TEXT NOT NULL
    DEFAULT (datetime('now'))
    CHECK (LENGTH(updated_at) = 19)
);

CREATE INDEX idx_p_user_id ON products(user_id);
CREATE INDEX idx_p_category_id ON products(category_id);
CREATE INDEX idx_p_name ON products(name);
CREATE INDEX idx_p_active ON products(active);
CREATE INDEX idx_p_created_at ON products(created_at);

