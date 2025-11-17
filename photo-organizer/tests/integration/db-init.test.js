/**
 * Database Initialization Test Harness
 * 
 * Manual test script for initializing the database and seeding sample data.
 * Run this in a browser console or as a Node.js script to verify database setup.
 */

import db from '../../src/services/db.js';
import { seedDatabase, sampleAlbums, samplePhotos } from '../../src/utils/sampleData.js';

/**
 * Initialize database and seed sample data
 * @returns {Promise<void>}
 */
async function testDatabaseInit() {
  console.group('🧪 Database Initialization Test');
  
  try {
    // Step 1: Initialize database
    console.log('Step 1: Initializing database...');
    await db.init();
    console.log('✅ Database initialized successfully');
    
    // Step 2: Verify tables exist
    console.log('\nStep 2: Verifying tables...');
    const albumsResult = db.query('SELECT name FROM sqlite_master WHERE type="table" AND name="albums"');
    const photosResult = db.query('SELECT name FROM sqlite_master WHERE type="table" AND name="photos"');
    
    if (albumsResult.length === 0) {
      throw new Error('Albums table does not exist');
    }
    if (photosResult.length === 0) {
      throw new Error('Photos table does not exist');
    }
    console.log('✅ Tables verified: albums, photos');
    
    // Step 3: Seed sample data
    console.log('\nStep 3: Seeding sample data...');
    await seedDatabase(db);
    console.log('✅ Sample data seeded successfully');
    
    // Step 4: Verify data was inserted
    console.log('\nStep 4: Verifying data insertion...');
    const albumCount = db.query('SELECT COUNT(*) as count FROM albums')[0].count;
    const photoCount = db.query('SELECT COUNT(*) as count FROM photos')[0].count;
    
    console.log(`📊 Albums in database: ${albumCount}`);
    console.log(`📊 Photos in database: ${photoCount}`);
    
    if (albumCount === 0) {
      throw new Error('No albums were inserted');
    }
    if (photoCount === 0) {
      throw new Error('No photos were inserted');
    }
    console.log('✅ Data verification passed');
    
    // Step 5: Test album queries
    console.log('\nStep 5: Testing album queries...');
    const albums = db.query('SELECT * FROM albums ORDER BY date DESC LIMIT 3');
    console.log('Most recent albums:');
    albums.forEach(album => {
      console.log(`  - ${album.title} (${album.date})`);
    });
    console.log('✅ Album queries working');
    
    // Step 6: Test photo queries
    console.log('\nStep 6: Testing photo queries...');
    if (albums.length > 0) {
      const albumId = albums[0].id;
      const photos = db.query('SELECT * FROM photos WHERE albumId = ? LIMIT 3', [albumId]);
      console.log(`Photos in album "${albums[0].title}":`);
      photos.forEach(photo => {
        console.log(`  - ${photo.title || 'Untitled'} (ID: ${photo.id})`);
      });
      console.log('✅ Photo queries working');
    }
    
    // Step 7: Test foreign key relationship
    console.log('\nStep 7: Testing foreign key relationships...');
    const albumsWithPhotos = db.query(`
      SELECT 
        a.id, 
        a.title, 
        COUNT(p.id) as photoCount
      FROM albums a
      LEFT JOIN photos p ON a.id = p.albumId
      GROUP BY a.id, a.title
      ORDER BY photoCount DESC
      LIMIT 3
    `);
    console.log('Albums with photo counts:');
    albumsWithPhotos.forEach(album => {
      console.log(`  - ${album.title}: ${album.photoCount} photos`);
    });
    console.log('✅ Foreign key relationships working');
    
    // Success summary
    console.log('\n' + '='.repeat(50));
    console.log('✨ All tests passed!');
    console.log('='.repeat(50));
    console.log(`Total albums: ${albumCount}`);
    console.log(`Total photos: ${photoCount}`);
    console.log('Database is ready for use.');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error);
    console.error('Stack trace:', error.stack);
    throw error;
  } finally {
    console.groupEnd();
  }
}

/**
 * Test database persistence
 * @returns {Promise<void>}
 */
async function testDatabasePersistence() {
  console.group('🧪 Database Persistence Test');
  
  try {
    console.log('Step 1: Checking for persisted database...');
    const savedDb = localStorage.getItem('photoOrganizerDb');
    
    if (!savedDb) {
      console.log('⚠️  No persisted database found. Run testDatabaseInit() first.');
      return;
    }
    
    console.log('✅ Persisted database found in localStorage');
    console.log(`Database size: ${(savedDb.length / 1024).toFixed(2)} KB`);
    
    // Initialize from persisted data
    console.log('\nStep 2: Loading from localStorage...');
    await db.init();
    
    const albumCount = db.query('SELECT COUNT(*) as count FROM albums')[0].count;
    const photoCount = db.query('SELECT COUNT(*) as count FROM photos')[0].count;
    
    console.log(`✅ Loaded ${albumCount} albums and ${photoCount} photos from localStorage`);
    
    console.log('\n' + '='.repeat(50));
    console.log('✨ Persistence test passed!');
    console.log('='.repeat(50));
    
  } catch (error) {
    console.error('\n❌ Persistence test failed:', error);
    throw error;
  } finally {
    console.groupEnd();
  }
}

/**
 * Reset database (clear localStorage and reinitialize)
 * @returns {Promise<void>}
 */
async function resetDatabase() {
  console.group('🧪 Database Reset');
  
  try {
    console.log('Resetting database...');
    db.reset();
    console.log('✅ Database reset successfully');
    console.log('Run testDatabaseInit() to seed data again.');
  } catch (error) {
    console.error('❌ Reset failed:', error);
    throw error;
  } finally {
    console.groupEnd();
  }
}

// Export test functions
export {
  testDatabaseInit,
  testDatabasePersistence,
  resetDatabase
};

// If running in browser console, make functions globally available
if (typeof window !== 'undefined') {
  window.testDatabaseInit = testDatabaseInit;
  window.testDatabasePersistence = testDatabasePersistence;
  window.resetDatabase = resetDatabase;
  
  console.log('📋 Test harness loaded. Available functions:');
  console.log('  - testDatabaseInit(): Initialize and seed database');
  console.log('  - testDatabasePersistence(): Test localStorage persistence');
  console.log('  - resetDatabase(): Clear and reset database');
}

// Auto-run if executed directly (for manual testing)
if (import.meta.url === `file://${process.argv[1]}` || typeof window !== 'undefined') {
  console.log('🚀 Running database initialization test...\n');
  testDatabaseInit().catch(console.error);
}
