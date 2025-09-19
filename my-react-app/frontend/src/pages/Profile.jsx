import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import ImageViewerModal from '../components/ImageViewerModal'; 

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const profilePhoto = user?.photos && user.photos.length > 0 ? `${import.meta.env.VITE_BACKEND_URL}${user.photos[0]}` : null;

  const handleImageClick = (index) => {
    setSelectedImageIndex(index);
  };

  const handleCloseModal = () => {
    setSelectedImageIndex(null);
  };

  return (
    <div style={styles.container}>

      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <span style={styles.heartIcon}>❤️</span>
          <span style={styles.appName}>Twingle</span>
        </div>
        <div style={styles.headerMiddle}>
          <div style={styles.userInfoBar}>
            <span style={styles.userName}>{user?.fullName || 'User'},</span>
            <span style={styles.userAge}>{user?.age || 'N/A'}</span>
            {user?.location ? <span style={styles.userCity}>, {user.location}</span> : <span style={styles.userCity}>, N/A</span>}
          </div>
        </div>
        <div style={styles.headerRight}>
          <Link to="/settings" style={styles.settingsButton}>
            <span style={styles.settingsIcon}>&#x2699;</span>
          </Link>
        </div>
      </div>


      <div style={styles.mainContent}>
        {/* Profile Photo Section */}
        <div style={styles.profilePhotoContainer}>
          {profilePhoto ? (
            <img
              src={profilePhoto}
              alt="Profile"
              style={styles.mainProfileImage}
              onClick={() => handleImageClick(0)} 
            />
          ) : (
            <div style={styles.placeholderImage}>No Photo</div>
          )}
          <div style={styles.smallPhotoThumbnails}>
            {user?.photos && user.photos.map((photo, index) => (
              <div
                key={index}
                style={{ ...styles.smallPhoto, backgroundImage: `url(${import.meta.env.VITE_BACKEND_URL}${photo})` }}
                onClick={() => handleImageClick(index)} // Pass actual index
              ></div>
            ))}
          </div>
        </div>


        <div style={styles.detailsContainer}>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>❤️ About Me</h3>
            <p style={styles.sectionContent}>{user?.bio || 'Welcome to the dating app! Here you can add your own about me in your About Me in the Settings.'}</p>
          </div>


          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>🔎 I am looking for</h3>
            <div style={styles.goalPill}>{user?.goal || 'Not set'}</div>
          </div>


          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>🪢 Interests</h3>
            <div style={styles.interestsContainer}>
              {user?.interests && user.interests.map((interest, index) => (
                <div key={index} style={styles.interestPill}>
                  {interest}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>


      <div style={styles.bottomNavBar}>
        <div style={styles.navProfilePhotoContainer}>
          {profilePhoto ? (
            <img src={profilePhoto} alt="Nav Profile" style={styles.navProfileImage} />
          ) : (
            <div style={styles.placeholderNavImage}></div>
          )}
        </div>
        <div style={styles.navButtons}>
          <Link to="/chat" style={{ textDecoration: 'none' }}>
            <button style={styles.navButton}>💬 Chat</button>
          </Link>
          <Link to="/matches" style={{ textDecoration: 'none' }}>
            <button style={styles.navButton}>❤️ Likes</button>
          </Link>
          <Link to="/swipe-match" style={{ textDecoration: 'none' }}>
            <button style={styles.navButton}>🔄 Swipe</button>
          </Link>
        </div>
      </div>


      {user?.photos && user.photos.length > 0 && (
        <ImageViewerModal
          images={user.photos} // Pass all photos
          initialIndex={selectedImageIndex}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Arial, sans-serif',
    position: 'relative',
    paddingTop: '60px',
    paddingBottom: '85px',
    width: '100vw',
  },
  header: {
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 1000,
    backgroundColor: '#87CEEB',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  heartIcon: {
    fontSize: '2em',
    color: 'white',
  },
  appName: {
    fontSize: '1.5em',
    fontWeight: 'bold',
    color: 'white',
  },
  headerMiddle: {
    flexGrow: 1,
    display: 'flex',
    justifyContent: 'center',
  },
  userInfoBar: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '5px 15px',
    display: 'flex',
    gap: '5px',
    alignItems: 'center',
    color: '#333',
    fontSize: '0.9em',
    fontWeight: 'bold',
  },
  userName: {
    color: '#007BFF',
  },
  userAge: {
    color: '#333',
  },
  userCity: {
    color: '#333',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
  },
  settingsButton: {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '1.5em',
    textDecoration: 'none',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: '#E91E63',
      transform: 'scale(1.05)',
    },
    '&:active': {
      backgroundColor: '#C2185B',
      transform: 'scale(0.95)',
    },
  },
  settingsIcon: {
    lineHeight: 1,
  },
  mainContent: {
    display: 'flex',
    flex: 1,
    padding: '20px',
    gap: '20px',
    maxWidth: '1920px',
    margin: '0 auto',
    justifyContent: 'center',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    backgroundColor: '#FFFFFF',
  },
  profilePhotoContainer: {
    flex: 1,
    minWidth: '300px',
    maxWidth: '400px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
  },
  mainProfileImage: {
    width: '100%',
    height: 'auto',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  placeholderImage: {
    width: '100%',
    height: '300px',
    backgroundColor: '#ccc',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#666',
    fontSize: '1.2em',
  },
  smallPhotoThumbnails: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
  },
  smallPhoto: {
    width: '60px',
    height: '60px',
    backgroundColor: '#eee',
    borderRadius: '5px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  detailsContainer: {
    flex: 2,
    minWidth: '300px',
    maxWidth: '800px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  section: {
    marginBottom: '15px',
  },
  sectionTitle: {
    fontSize: '1.2em',
    color: '#333',
    marginBottom: '10px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  sectionContent: {
    color: '#666',
    lineHeight: '1.6',
  },
  goalPill: {
    backgroundColor: '#FFD1DC',
    color: '#E91E63',
    padding: '8px 15px',
    borderRadius: '20px',
    display: 'inline-block',
    fontWeight: 'bold',
  },
  interestsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginTop: '10px',
  },
  interestPill: {
    backgroundColor: '#FFD1DC',
    color: '#E91E63',
    padding: '8px 15px',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'default',
    transition: 'background-color 0.2s ease',
    fontSize: '0.9em',
  },
  bottomNavBar: {
    position: 'fixed',
    bottom: 0,
    width: '100%',
    zIndex: 1000,
    backgroundColor: '#87CEEB',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    boxShadow: '0 -2px 4px rgba(0,0,0,0.1)',
  },
  navProfilePhotoContainer: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid white',
    flexShrink: 0,
    cursor: 'pointer',
    transition: 'transform 0.1s ease',
    '&:hover': {
      transform: 'scale(1.03)',
    },
    '&:active': {
      transform: 'scale(0.97)',
    },
  },
  navProfileImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholderNavImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FF69B4',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontSize: '1.5em',
  },
  navButtons: {
    display: 'flex',
    gap: '15px',
  },
  navButton: {
    backgroundColor: 'white',
    color: '#87CEEB',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.9em',
    fontWeight: 'bold',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    whiteSpace: 'nowrap',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      transform: 'scale(1.01)',
    },
    '&:active': {
      transform: 'scale(0.99)',
    },
  },
};

export default Profile;
