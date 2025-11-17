import React, { useRef, useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { format, parseISO } from 'date-fns';
import { Calendar, Image as ImageIcon } from 'lucide-react';
import './Album.css';

const Album = ({ album, index, moveAlbum }) => {
  const ref = useRef(null);
  const [imageError, setImageError] = useState(false);

  const [{ isDragging }, drag] = useDrag({
    type: 'album',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'album',
    hover: (draggedItem) => {
      if (!ref.current) {
        return;
      }
      const dragIndex = draggedItem.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      moveAlbum(dragIndex, hoverIndex);
      draggedItem.index = hoverIndex;
    },
  });

  drag(drop(ref));

  const opacity = isDragging ? 0.5 : 1;
  const formattedDate = format(parseISO(album.date), 'MMM d, yyyy');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // Future: Navigate to album detail page
      console.log('Album selected:', album.title);
    }
  };

  return (
    <div
      ref={ref}
      className="album"
      style={{ opacity }}
      role="button"
      aria-label={`Album ${album.title}, created on ${formattedDate}. Press Enter to view photos.`}
      aria-pressed="false"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {album.coverPhotoUrl && !imageError ? (
        <div
          className="album-cover"
          style={{ backgroundImage: `url(${album.coverPhotoUrl})` }}
          role="img"
          aria-label={`Cover photo for ${album.title}`}
          onError={() => setImageError(true)}
        >
          <img
            src={album.coverPhotoUrl}
            alt=""
            style={{ display: 'none' }}
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        <div className="album-cover album-cover-placeholder" role="img" aria-label="No cover photo">
          <ImageIcon size={48} aria-hidden="true" />
        </div>
      )}
      
      <div className="album-info">
        <h3 className="album-title">{album.title}</h3>
        <div className="album-date">
          <Calendar size={14} />
          <span>{formattedDate}</span>
        </div>
      </div>
    </div>
  );
};

export default Album;