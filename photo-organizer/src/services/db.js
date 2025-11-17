/**
 * Database Adapter - Client-side SQLite using sql.js
 * 
 * Provides a simple interface for initializing and interacting with
 * a client-side SQLite database stored in the browser.
 */

import initSqlJs from 'sql.js';

class DatabaseAdapter {
  constructor() {
    this.db = null;
    this.SQL = null;
  }

  /**
   * Initialize the SQLite database
   * Creates tables and loads any existing data from localStorage
   * @returns {Promise<void>}
   */
  async init() {
    try {
      // Initialize sql.js
      this.SQL = await initSqlJs({
        locateFile: file => `https://sql.js.org/dist/${file}`
      });

      // Try to load existing database from localStorage
      const savedDb = localStorage.getItem('photoOrganizerDb');
      if (savedDb) {
        const uint8Array = new Uint8Array(JSON.parse(savedDb));
        this.db = new this.SQL.Database(uint8Array);
      } else {
        // Create new database
        this.db = new this.SQL.Database();
        this.createTables();
      }

      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Failed to initialize database:', error);
      throw error;
    }
  }

  /**
   * Create database tables
   * @private
   */
  createTables() {
    // Albums table
    this.run(`
      CREATE TABLE IF NOT EXISTS albums (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        date TEXT NOT NULL,
        coverPhotoUrl TEXT,
        customOrder INTEGER
      )
    `);

    // Photos table
    this.run(`
      CREATE TABLE IF NOT EXISTS photos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        albumId INTEGER NOT NULL,
        url TEXT NOT NULL,
        title TEXT,
        FOREIGN KEY (albumId) REFERENCES albums(id)
      )
    `);

    this.save();
  }

  /**
   * Execute a SQL command that doesn't return results (INSERT, UPDATE, DELETE)
   * @param {string} sql - SQL command to execute
   * @param {Array} params - Parameters for the SQL command
   * @returns {void}
   */
  run(sql, params = []) {
    try {
      this.db.run(sql, params);
      this.save();
    } catch (error) {
      console.error('Database run error:', error);
      throw error;
    }
  }

  /**
   * Execute a SQL query that returns results (SELECT)
   * @param {string} sql - SQL query to execute
   * @param {Array} params - Parameters for the SQL query
   * @returns {Array<Object>} Array of result objects
   */
  query(sql, params = []) {
    try {
      const stmt = this.db.prepare(sql);
      stmt.bind(params);
      
      const results = [];
      while (stmt.step()) {
        const row = stmt.getAsObject();
        results.push(row);
      }
      stmt.free();
      
      return results;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  }

  /**
   * Save the current database state to localStorage
   * @private
   */
  save() {
    try {
      const data = this.db.export();
      const buffer = JSON.stringify(Array.from(data));
      localStorage.setItem('photoOrganizerDb', buffer);
    } catch (error) {
      console.error('Failed to save database:', error);
      throw error;
    }
  }

  /**
   * Clear all data and reset the database
   */
  reset() {
    localStorage.removeItem('photoOrganizerDb');
    this.db = new this.SQL.Database();
    this.createTables();
  }
}

// Export singleton instance
export const db = new DatabaseAdapter();
export default db;
