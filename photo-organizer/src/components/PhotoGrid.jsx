import React, { useState } from 'react'
import { ImageOff } from 'lucide-react'
import './PhotoGrid.css'

const PhotoGrid = ({ photos }) => {
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (photoId) => {
    setImageErrors((prev) => ({ ...prev, [photoId]: true }));
  };

  const handleKeyDown = (e, photo) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      // Future: Open photo in lightbox/modal
      console.log('Photo selected:', photo.title);
    }
  };

  return (
    <div className="photo-grid" role="list" aria-label="Photo gallery">
      {photos.map((photo) => (
        <div
          key={photo.id}
          className="photo-tile"
          role="listitem"
          tabIndex={0}
          aria-label={`Photo: ${photo.title}`}
          onKeyDown={(e) => handleKeyDown(e, photo)}
        >
          {imageErrors[photo.id] ? (
            <div className="photo-error" role="img" aria-label="Image failed to load">
              <ImageOff size={48} aria-hidden="true" />
              <span className="error-text">Image unavailable</span>
            </div>
          ) : (
            <img
              src={photo.url}
              alt={photo.title || 'Photo'}
              className="photo-image"
              loading="lazy"
              onError={() => handleImageError(photo.id)}
            />
          )}
          <div className="photo-overlay" aria-hidden="true">
            <span className="photo-title">{photo.title}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PhotoGrid