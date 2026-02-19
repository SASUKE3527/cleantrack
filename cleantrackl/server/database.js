const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'cleansight.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image_path TEXT,
    latitude REAL,
    longitude REAL,
    address TEXT,
    waste_type TEXT,
    severity TEXT,
    description TEXT,
    ai_verified INTEGER DEFAULT 0,
    ai_category TEXT,
    ai_confidence REAL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    user_id INTEGER DEFAULT 1
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    points INTEGER DEFAULT 0,
    badge TEXT DEFAULT 'Bronze Cleaner',
    reports_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS predictions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    latitude REAL,
    longitude REAL,
    risk_level TEXT,
    probability REAL,
    predicted_for DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Insert default user
  db.run(`INSERT OR IGNORE INTO users (id, name, email, points, badge) VALUES (1, 'Eco Warrior', 'user@cleansight.com', 150, 'Silver Cleaner')`);
});

module.exports = db;