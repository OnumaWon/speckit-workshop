/**
 * Photo Service
 * 
 * Business logic for managing photos within albums.
 * Provides methods to list and retrieve photos.
 */

import db from './db.js';

class PhotoService {
  /**
   * List all photos for a specific album
   * @param {number} albumId - Album ID
   * @returns {Promise<Array<Object>>} Array of photo objects
   */
  async listPhotos(albumId) {
    try {
      const photos = db.query(
        'SELECT * FROM photos WHERE albumId = ? ORDER BY id ASC',
        [albumId]
      );
      
      return photos;
    } catch (error) {
      console.error('PhotoService.listPhotos error:', error);
      throw error;
    }
  }

  /**
   * Get a single photo by ID
   * @param {number} id - Photo ID
   * @returns {Promise<Object|null>} Photo object or null if not found
   */
  async getPhoto(id) {
    try {
      const photos = db.query('SELECT * FROM photos WHERE id = ?', [id]);
      return photos.length > 0 ? photos[0] : null;
    } catch (error) {
      console.error('PhotoService.getPhoto error:', error);
      throw error;
    }
  }

  /**
   * Count photos in a specific album
   * @param {number} albumId - Album ID
   * @returns {Promise<number>} Number of photos in the album
   */
  async countPhotos(albumId) {
    try {
      const result = db.query(
        'SELECT COUNT(*) as count FROM photos WHERE albumId = ?',
        [albumId]
      );
      return result[0]?.count || 0;
    } catch (error) {
      console.error('PhotoService.countPhotos error:', error);
      throw error;
    }
  }

  /**
   * Count total photos across all albums
   * @returns {Promise<number>} Total number of photos
   */
  async countAllPhotos() {
    try {
      const result = db.query('SELECT COUNT(*) as count FROM photos');
      return result[0]?.count || 0;
    } catch (error) {
      console.error('PhotoService.countAllPhotos error:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const photoService = new PhotoService();
export default photoService;
