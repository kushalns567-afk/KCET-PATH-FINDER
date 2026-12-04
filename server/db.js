import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'kcet.db');

export const db = new Database(DB_PATH);

// Enable WAL mode for better concurrency and foreign keys
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export function initDatabase() {
  // Users Table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      kcet_rank INTEGER,
      category TEXT DEFAULT 'GM',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Colleges Table
  db.exec(`
    CREATE TABLE IF NOT EXISTS colleges (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      established INTEGER,
      type TEXT,
      nirf INTEGER,
      naac TEXT,
      avg_package TEXT,
      highest_package TEXT,
      fee_govt TEXT,
      fee_management TEXT,
      campus_size TEXT,
      facilities TEXT,
      website TEXT,
      phone TEXT,
      email TEXT,
      image TEXT,
      cutoffs TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Relational index for fast cutoff lookups & filtering
  db.exec(`
    CREATE TABLE IF NOT EXISTS cutoffs_index (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      college_id TEXT NOT NULL,
      branch_code TEXT NOT NULL,
      round INTEGER NOT NULL,
      category TEXT NOT NULL,
      cutoff_rank INTEGER NOT NULL,
      FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS idx_cutoffs_lookup 
    ON cutoffs_index (category, cutoff_rank, branch_code, round);
  `);

  // User Option Entry preferences
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_options (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      option_id TEXT NOT NULL,
      college_id TEXT NOT NULL,
      branch_code TEXT NOT NULL,
      branch_name TEXT,
      branch_icon TEXT,
      cutoff_rank INTEGER,
      category TEXT,
      chance_type TEXT,
      chance_score REAL,
      priority_order INTEGER NOT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(user_id, option_id)
    );
  `);

  // Feedback Table
  db.exec(`
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      user_name TEXT,
      rating INTEGER NOT NULL,
      category TEXT,
      comment TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );
  `);

  console.log('Database tables initialized successfully at:', DB_PATH);
}
