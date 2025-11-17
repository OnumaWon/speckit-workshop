import React from 'react';
import { format, parseISO } from 'date-fns';
import Album from './Album';
import './AlbumGrid.css';

const AlbumGrid = ({ albums, moveAlbum }) => {
  // Group albums by month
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

  // Sort months in reverse chronological order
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

export default AlbumGrid;