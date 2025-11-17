/**
 * Album Service
 * 
 * Business logic for managing photo albums.
 * Provides methods to list, retrieve, and reorder albums.
 */

import db from './db.js';

class AlbumService {
  /**
   * List all albums ordered by custom order (if set) or by date (most recent first)
   * @returns {Promise<Array<Object>>} Array of album objects
   */
  async listAlbums() {
    try {
      // Query albums, prioritizing customOrder, then falling back to date DESC
      const albums = db.query(`
        SELECT * FROM albums 
        ORDER BY COALESCE(customOrder, 999999) ASC, date DESC
      `);
      
      return albums;
    } catch (error) {
      console.error('AlbumService.listAlbums error:', error);
      throw error;
    }
  }

  /**
   * Get a single album by ID
   * @param {number} id - Album ID
   * @returns {Promise<Object|null>} Album object or null if not found
   */
  async getAlbum(id) {
    try {
      const albums = db.query('SELECT * FROM albums WHERE id = ?', [id]);
      return albums.length > 0 ? albums[0] : null;
    } catch (error) {
      console.error('AlbumService.getAlbum error:', error);
      throw error;
    }
  }

  /**
   * Save custom order for albums after drag-and-drop reordering
   * @param {Array<{id: number, order: number}>} orderArray - Array of {id, order} objects
   * @returns {Promise<void>}
   */
  async saveOrder(orderArray) {
    try {
      // Update customOrder for each album in the array
      for (const item of orderArray) {
        db.run(
          'UPDATE albums SET customOrder = ? WHERE id = ?',
          [item.order, item.id]
        );
      }
      
      console.log('Album order saved:', orderArray.length, 'albums updated');
    } catch (error) {
      console.error('AlbumService.saveOrder error:', error);
      throw error;
    }
  }

  /**
   * Get albums grouped by month
   * @returns {Promise<Object>} Object with month keys and album arrays as values
   */
  async getAlbumsGroupedByMonth() {
    try {
      const albums = await this.listAlbums();
      const grouped = {};
      
      albums.forEach(album => {
        // Extract month from date (format: YYYY-MM-DD)
        const date = new Date(album.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!grouped[monthKey]) {
          grouped[monthKey] = {
            month: monthKey,
            displayName: date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' }),
            albums: []
          };
        }
        
        grouped[monthKey].albums.push(album);
      });
      
      return grouped;
    } catch (error) {
      console.error('AlbumService.getAlbumsGroupedByMonth error:', error);
      throw error;
    }
  }

  /**
   * Count total albums
   * @returns {Promise<number>} Number of albums
   */
  async countAlbums() {
    try {
      const result = db.query('SELECT COUNT(*) as count FROM albums');
      return result[0]?.count || 0;
    } catch (error) {
      console.error('AlbumService.countAlbums error:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const albumService = new AlbumService();
export default albumService;
