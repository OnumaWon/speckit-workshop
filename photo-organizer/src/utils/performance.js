/**
 * Performance Utilities
 * 
 * Utility functions for optimizing performance with large datasets
 */

/**
 * Simple debounce function to limit function execution rate
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Chunk array into smaller arrays for batch processing
 * @param {Array} array - Array to chunk
 * @param {number} size - Chunk size
 * @returns {Array} Array of chunks
 */
export const chunk = (array, size) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

/**
 * Virtual scrolling helper - calculate visible items based on viewport
 * @param {number} scrollTop - Current scroll position
 * @param {number} itemHeight - Height of each item
 * @param {number} containerHeight - Height of container
 * @param {number} totalItems - Total number of items
 * @param {number} overscan - Number of items to render outside viewport (default: 3)
 * @returns {Object} { startIndex, endIndex, offsetY }
 */
export const calculateVisibleRange = (
  scrollTop,
  itemHeight,
  containerHeight,
  totalItems,
  overscan = 3
) => {
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleCount = Math.ceil(containerHeight / itemHeight);
  const endIndex = Math.min(totalItems, startIndex + visibleCount + overscan * 2);
  const offsetY = startIndex * itemHeight;

  return { startIndex, endIndex, offsetY };
};

/**
 * Batch process large arrays to avoid blocking the main thread
 * @param {Array} items - Items to process
 * @param {Function} processItem - Function to process each item
 * @param {number} batchSize - Items per batch (default: 50)
 * @returns {Promise} Resolves when all items are processed
 */
export const batchProcess = async (items, processItem, batchSize = 50) => {
  const chunks = chunk(items, batchSize);
  
  for (const batch of chunks) {
    await new Promise((resolve) => {
      setTimeout(() => {
        batch.forEach(processItem);
        resolve();
      }, 0);
    });
  }
};

/**
 * Memoize expensive function results
 * @param {Function} fn - Function to memoize
 * @returns {Function} Memoized function
 */
export const memoize = (fn) => {
  const cache = new Map();
  
  return (...args) => {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};

/**
 * Request idle callback polyfill for non-supporting browsers
 * @param {Function} callback - Function to call when idle
 * @returns {number} Request ID
 */
export const requestIdleCallback = window.requestIdleCallback || ((cb) => {
  const start = Date.now();
  return setTimeout(() => {
    cb({
      didTimeout: false,
      timeRemaining: () => Math.max(0, 50 - (Date.now() - start)),
    });
  }, 1);
});

/**
 * Cancel idle callback
 * @param {number} id - Request ID to cancel
 */
export const cancelIdleCallback = window.cancelIdleCallback || ((id) => {
  clearTimeout(id);
});
