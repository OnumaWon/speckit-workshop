/**
 * Virtual Album Grid
 * 
 * Performance-optimized album grid using virtual scrolling for large datasets.
 * Only renders albums that are visible in the viewport plus a small overscan buffer.
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import Album from './Album';
import { debounce } from '../utils/performance';
import './AlbumGrid.css';

const ALBUM_HEIGHT = 280; // Approximate height of album tile + gap
const OVERSCAN = 5; // Number of items to render outside viewport

const VirtualAlbumGrid = ({ albums, moveAlbum, enabled = false }) => {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);

  // If virtualization is disabled, render normal grid
  if (!enabled || albums.length < 50) {
    return <AlbumGrid albums={albums} moveAlbum={moveAlbum} />;
  }

  // Group albums by month
  const groupedAlbums = useMemo(() => {
    return albums.reduce((groups, album, index) => {
      const date = parseISO(album.date);
      const monthKey = format(date, 'yyyy-MM');
      const monthDisplay = format(date, 'MMMM yyyy');

      if (!groups[monthKey]) {
        groups[monthKey] = {
          display: monthDisplay,
          albums: []
        };
      }

      groups[monthKey].albums.push({ ...album, originalIndex: index });
      return groups;
    }, {});
  }, [albums]);

  // Sort months in reverse chronological order
  const sortedMonths = useMemo(() => {
    return Object.keys(groupedAlbums).sort((a, b) => b.localeCompare(a));
  }, [groupedAlbums]);

  // Calculate visible range
  const visibleRange = useMemo(() => {
    const startIndex = Math.max(0, Math.floor(scrollTop / ALBUM_HEIGHT) - OVERSCAN);
    const visibleCount = Math.ceil(containerHeight / ALBUM_HEIGHT);
    const endIndex = Math.min(albums.length, startIndex + visibleCount + OVERSCAN * 2);
    
    return { startIndex, endIndex };
  }, [scrollTop, containerHeight, albums.length]);

  // Handle scroll with debounce
  useEffect(() => {
    const handleScroll = debounce(() => {
      if (containerRef.current) {
        setScrollTop(containerRef.current.scrollTop);
      }
    }, 16); // ~60fps

    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      setContainerHeight(container.clientHeight);
      
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Update container height on resize
  useEffect(() => {
    const handleResize = debounce(() => {
      if (containerRef.current) {
        setContainerHeight(containerRef.current.clientHeight);
      }
    }, 100);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalHeight = albums.length * ALBUM_HEIGHT;

  return (
    <div
      ref={containerRef}
      className="album-grid-container virtual-scroll"
      role="region"
      aria-label="Photo albums organized by month"
      style={{ height: '100vh', overflow: 'auto' }}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {sortedMonths.map((monthKey) => {
          const group = groupedAlbums[monthKey];
          const visibleAlbums = group.albums.filter((album) => {
            const index = album.originalIndex;
            return index >= visibleRange.startIndex && index < visibleRange.endIndex;
          });

          if (visibleAlbums.length === 0) return null;

          return (
            <section
              key={monthKey}
              className="month-group"
              aria-labelledby={`month-${monthKey}`}
              style={{
                position: 'absolute',
                top: visibleAlbums[0].originalIndex * ALBUM_HEIGHT,
                width: '100%'
              }}
            >
              <h2 id={`month-${monthKey}`} className="month-header">
                {group.display}
              </h2>
              <div className="album-grid" role="list" aria-label={`Albums from ${group.display}`}>
                {visibleAlbums.map((album) => (
                  <div key={album.id} role="listitem">
                    <Album
                      album={album}
                      index={album.originalIndex}
                      moveAlbum={moveAlbum}
                    />
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

// Standard non-virtualized grid (fallback for small datasets)
const AlbumGrid = ({ albums, moveAlbum }) => {
  const groupedAlbums = albums.reduce((groups, album, index) => {
    const date = parseISO(album.date);
    const monthKey = format(date, 'yyyy-MM');
    const monthDisplay = format(date, 'MMMM yyyy');

    if (!groups[monthKey]) {
      groups[monthKey] = {
        display: monthDisplay,
        albums: []
      };
    }

    groups[monthKey].albums.push({ ...album, originalIndex: index });
    return groups;
  }, {});

  const sortedMonths = Object.keys(groupedAlbums).sort((a, b) => b.localeCompare(a));

  return (
    <div className="album-grid-container" role="region" aria-label="Photo albums organized by month">
      {sortedMonths.map((monthKey) => (
        <section key={monthKey} className="month-group" aria-labelledby={`month-${monthKey}`}>
          <h2 id={`month-${monthKey}`} className="month-header">{groupedAlbums[monthKey].display}</h2>
          <div className="album-grid" role="list" aria-label={`Albums from ${groupedAlbums[monthKey].display}`}>
            {groupedAlbums[monthKey].albums.map((album) => (
              <div key={album.id} role="listitem">
                <Album
                  album={album}
                  index={album.originalIndex}
                  moveAlbum={moveAlbum}
                />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default VirtualAlbumGrid;
