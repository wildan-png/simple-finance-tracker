import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Ensure the data directory exists
const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'finance.db');
console.log('Database path:', dbPath);

// Create database instance
const db = new Database(dbPath);

// Initialize database with tables
export function initializeDatabase() {
  try {
    console.log('Starting database initialization...');
    
    // Create transactions table
    db.exec(`
      CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount DECIMAL(10,2) NOT NULL,
        type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
        date TEXT NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create index for better performance
    db.exec(`
      CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
      CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
    `);

    // Verify table was created
    const tableExists = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='transactions'").get();
    console.log('Table exists check:', tableExists);
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

// Initialize database immediately
initializeDatabase();

// Function to ensure database is ready
function ensureDatabaseReady() {
  try {
    const tableExists = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='transactions'").get();
    if (!tableExists) {
      console.log('Table not found, reinitializing database...');
      initializeDatabase();
    }
  } catch (error) {
    console.error('Error checking database readiness:', error);
    initializeDatabase();
  }
}

// Transaction type definitions
export interface Transaction {
  id?: number;
  amount: number;
  type: 'income' | 'expense';
  date: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
}

// Database operations
export const transactionQueries = {
  // Get all transactions
  getAll: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      SELECT * FROM transactions 
      ORDER BY date DESC, created_at DESC
    `);
  })(),

  // Get transactions by date range
  getByDateRange: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      SELECT * FROM transactions 
      WHERE date BETWEEN ? AND ?
      ORDER BY date DESC, created_at DESC
    `);
  })(),

  // Get current month transactions
  getCurrentMonth: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      SELECT * FROM transactions 
      WHERE strftime('%Y-%m', date) = strftime('%Y-%m', 'now')
      ORDER BY date DESC, created_at DESC
    `);
  })(),

  // Get summary for current month
  getCurrentMonthSummary: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      SELECT 
        type,
        SUM(amount) as total
      FROM transactions 
      WHERE strftime('%Y-%m', date) = strftime('%Y-%m', 'now')
      GROUP BY type
    `);
  })(),

  // Insert new transaction
  insert: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      INSERT INTO transactions (amount, type, date, description)
      VALUES (?, ?, ?, ?)
    `);
  })(),

  // Update transaction
  update: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      UPDATE transactions 
      SET amount = ?, type = ?, date = ?, description = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);
  })(),

  // Delete transaction
  delete: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      DELETE FROM transactions WHERE id = ?
    `);
  })(),

  // Get transaction by ID
  getById: (() => {
    ensureDatabaseReady();
    return db.prepare(`
      SELECT * FROM transactions WHERE id = ?
    `);
  })()
};

export default db; 