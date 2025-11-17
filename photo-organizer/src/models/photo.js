/**
 * Photo Model
 * 
 * Defines the data shape and validation for Photo entities.
 */

/**
 * Photo entity structure
 * @typedef {Object} Photo
 * @property {number} id - Unique identifier
 * @property {number} albumId - Foreign key to parent album
 * @property {string} url - URL to the photo resource
 * @property {string|null} title - Optional display title
 */

/**
 * Create a new Photo object with validation
 * @param {Object} data - Photo data
 * @param {number} data.albumId - Album ID (required)
 * @param {string} data.url - Photo URL (required)
 * @param {string} [data.title] - Photo title
 * @returns {Photo} Validated photo object
 * @throws {Error} If required fields are missing or invalid
 */
export function createPhoto(data) {
  if (!data.albumId || typeof data.albumId !== 'number') {
    throw new Error('Photo albumId is required and must be a number');
  }
  
  if (!data.url || typeof data.url !== 'string') {
    throw new Error('Photo url is required and must be a string');
  }
  
  // Basic URL validation
  try {
    new URL(data.url);
  } catch (e) {
    // If it's not a valid URL, check if it's a data URI
    if (!data.url.startsWith('data:')) {
      throw new Error('Photo url must be a valid URL or data URI');
    }
  }
  
  return {
    id: data.id || null,
    albumId: data.albumId,
    url: data.url,
    title: data.title || null
  };
}

/**
 * Validate a photo object
 * @param {Photo} photo - Photo to validate
 * @returns {boolean} True if valid
 * @throws {Error} If validation fails
 */
export function validatePhoto(photo) {
  if (!photo || typeof photo !== 'object') {
    throw new Error('Photo must be an object');
  }
  
  if (!photo.albumId || typeof photo.albumId !== 'number') {
    throw new Error('Photo albumId is required and must be a number');
  }
  
  if (!photo.url || typeof photo.url !== 'string') {
    throw new Error('Photo url is required and must be a string');
  }
  
  return true;
}

/**
 * Check if a photo URL is loadable
 * @param {string} url - URL to check
 * @returns {Promise<boolean>} True if image loads successfully
 */
export async function isPhotoLoadable(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

export default {
  createPhoto,
  validatePhoto,
  isPhotoLoadable
};
