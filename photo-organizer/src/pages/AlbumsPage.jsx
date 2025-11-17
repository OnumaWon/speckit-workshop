/**
 * Albums Page
 * 
 * Main page component that displays all photo albums grouped by month.
 * Fetches albums from AlbumService and handles empty state.
 */

import React, { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import AlbumGrid from '../components/AlbumGrid';
import albumService from '../services/albumService';
import db from '../services/db';
import { seedDatabase } from '../utils/sampleData';
import './AlbumsPage.css';

const AlbumsPage = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEmpty, setIsEmpty] = useState(false);

  useEffect(() => {
    initializeAndLoadAlbums();
  }, []);

  const initializeAndLoadAlbums = async () => {
    try {
      setLoading(true);
      setError(null);

      // Initialize database
      await db.init();

      // Check if we need to seed data
      const count = await albumService.countAlbums();
      if (count === 0) {
        console.log('No albums found, seeding sample data...');
        await seedDatabase(db);
      }

      // Load albums
      await loadAlbums();
    } catch (err) {
      console.error('Failed to initialize albums:', err);
      setError('Failed to load albums. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  const loadAlbums = async () => {
    try {
      const albumList = await albumService.listAlbums();
      setAlbums(albumList);
      setIsEmpty(albumList.length === 0);
    } catch (err) {
      console.error('Failed to load albums:', err);
      throw err;
    }
  };

  const moveAlbum = async (dragIndex, hoverIndex) => {
    // Update UI optimistically
    setAlbums((prevAlbums) => {
      const newAlbums = [...prevAlbums];
      const draggedAlbum = newAlbums[dragIndex];
      newAlbums.splice(dragIndex, 1);
      newAlbums.splice(hoverIndex, 0, draggedAlbum);
      return newAlbums;
    });

    // Persist to database (will be implemented in US3)
    try {
      const orderArray = albums.map((album, index) => ({
        id: album.id,
        order: index
      }));
      await albumService.saveOrder(orderArray);
    } catch (err) {
      console.error('Failed to save album order:', err);
      // Reload albums to revert to saved state
      await loadAlbums();
    }
  };

  if (loading) {
    return (
      <div className="albums-page">
        <header className="albums-header">
          <h1>Photo Organizer</h1>
          <p>Organize your photos by date with drag & drop</p>
        </header>
        <main className="albums-main" role="main" aria-live="polite" aria-busy="true">
          <div className="loading-state">
            <div className="spinner" role="status" aria-label="Loading"></div>
            <p>Loading albums...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="albums-page">
        <header className="albums-header">
          <h1>Photo Organizer</h1>
          <p>Organize your photos by date with drag & drop</p>
        </header>
        <main className="albums-main" role="main">
          <div className="error-state" role="alert" aria-live="assertive">
            <p className="error-message">{error}</p>
            <button
              onClick={initializeAndLoadAlbums}
              className="retry-button"
              aria-label="Retry loading albums"
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="albums-page">
        <header className="albums-header">
          <h1>Photo Organizer</h1>
          <p>Organize your photos by date with drag & drop</p>
        </header>
        <main className="albums-main" role="main">
          <div className="empty-state" role="status" aria-live="polite">
            <svg
              className="empty-icon"
              width="120"
              height="120"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <h2>No Albums Yet</h2>
            <p>You don't have any photo albums yet.</p>
            <p className="empty-hint">
              Albums will appear here once you start organizing your photos.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="albums-page">
        <header className="albums-header">
          <h1>Photo Organizer</h1>
          <p>Organize your photos by date with drag & drop</p>
          <div className="albums-count">
            {albums.length} {albums.length === 1 ? 'album' : 'albums'}
          </div>
        </header>
        <main className="albums-main">
          <AlbumGrid albums={albums} moveAlbum={moveAlbum} />
        </main>
      </div>
    </DndProvider>
  );
};

export default AlbumsPage;
