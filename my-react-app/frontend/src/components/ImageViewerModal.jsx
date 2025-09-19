import React, { useState, useEffect } from 'react';

const ImageViewerModal = ({ images, initialIndex, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentImageIndex(initialIndex);
  }, [initialIndex, images]);

  if (!images || images.length === 0 || currentImageIndex === null || currentImageIndex === undefined) return null;

  const currentImageUrl = `${import.meta.env.VITE_BACKEND_URL}${images[currentImageIndex]}`;

  const goToPrev = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = (e) => {
    e.stopPropagation(); // Prevent closing the modal
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const showNavButtons = images.length > 1;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeButton} onClick={onClose}>&times;</button>
        {showNavButtons && (
          <button style={styles.navButtonLeft} onClick={goToPrev}>&lt;</button>
        )}
        <img src={currentImageUrl} alt="Full Screen" style={styles.fullImage} />
        {showNavButtons && (
          <button style={styles.navButtonRight} onClick={goToNext}>&gt;</button>
        )}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
  },
  modalContent: {
    position: 'relative',
    maxWidth: '90vw',
    maxHeight: '90vh',
    backgroundColor: 'transparent',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    color: '#333',
    border: 'none',
    borderRadius: '50%',
    width: '45px',
    height: '45px',
    fontSize: '2.2em',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2001,
    padding: '0',
    lineHeight: '1',
    boxSizing: 'border-box',
    flexShrink: 0,
    flexBasis: 'auto',
    margin: '0',
  },
  navButtonLeft: {
    position: 'absolute',
    left: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    color: '#333',
    border: 'none',
    borderRadius: '50%',
    width: '55px',
    height: '55px',
    fontSize: '2.8em',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2001,
    padding: '0',
    lineHeight: '1',
    boxSizing: 'border-box',
    flexShrink: 0,
    flexBasis: 'auto',
    margin: '0',
  },
  navButtonRight: {
    position: 'absolute',
    right: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    color: '#333',
    border: 'none',
    borderRadius: '50%',
    width: '55px',
    height: '55px',
    fontSize: '2.8em',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2001,
    padding: '0',
    lineHeight: '1',
    boxSizing: 'border-box',
    flexShrink: 0,
    flexBasis: 'auto',
    margin: '0',
  },
  fullImage: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
    borderRadius: '8px',
  },
};

export default ImageViewerModal;
