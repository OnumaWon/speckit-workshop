/**
 * Album Model
 * 
 * Defines the data shape and validation for Album entities.
 */

/**
 * Album entity structure
 * @typedef {Object} Album
 * @property {number} id - Unique identifier
 * @property {string} title - Display name of the album
 * @property {string} date - ISO 8601 date string (YYYY-MM-DD)
 * @property {string|null} coverPhotoUrl - URL to cover photo thumbnail
 * @property {number|null} customOrder - User-defined sort order
 */

/**
 * Create a new Album object with validation
 * @param {Object} data - Album data
 * @param {string} data.title - Album title (required)
 * @param {string} data.date - Album date in YYYY-MM-DD format (required)
 * @param {string} [data.coverPhotoUrl] - Cover photo URL
 * @param {number} [data.customOrder] - Custom order position
 * @returns {Album} Validated album object
 * @throws {Error} If required fields are missing or invalid
 */
export function createAlbum(data) {
  if (!data.title || typeof data.title !== 'string') {
    throw new Error('Album title is required and must be a string');
  }
  
  if (!data.date || typeof data.date !== 'string') {
    throw new Error('Album date is required and must be a string in YYYY-MM-DD format');
  }
  
  // Validate date format
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(data.date)) {
    throw new Error('Album date must be in YYYY-MM-DD format');
  }
  
  return {
    id: data.id || null,
    title: data.title,
    date: data.date,
    coverPhotoUrl: data.coverPhotoUrl || null,
    customOrder: data.customOrder !== undefined ? data.customOrder : null
  };
}

/**
 * Validate an album object
 * @param {Album} album - Album to validate
 * @returns {boolean} True if valid
 * @throws {Error} If validation fails
 */
export function validateAlbum(album) {
  if (!album || typeof album !== 'object') {
    throw new Error('Album must be an object');
  }
  
  if (!album.title || typeof album.title !== 'string') {
    throw new Error('Album title is required and must be a string');
  }
  
  if (!album.date || typeof album.date !== 'string') {
    throw new Error('Album date is required and must be a string');
  }
  
  return true;
}

/**
 * Extract month from album date for grouping
 * @param {Album} album - Album object
 * @returns {string} Month in "YYYY-MM" format
 */
export function getAlbumMonth(album) {
  const date = new Date(album.date);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

/**
 * Get display name for album month
 * @param {Album} album - Album object
 * @returns {string} Month name and year (e.g., "November 2025")
 */
export function getAlbumMonthDisplay(album) {
  const date = new Date(album.date);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
}

export default {
  createAlbum,
  validateAlbum,
  getAlbumMonth,
  getAlbumMonthDisplay
};
