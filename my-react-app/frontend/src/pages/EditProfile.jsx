import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { goals, MAX_FILE_SIZE } from '../constants';
import useProfileUpdate from '../hooks/useProfileUpdate';

const EditProfile = () => {
  const { user, loadUser } = useAuth();
  const navigate = useNavigate();


  const [aboutMe, setAboutMe] = useState(user?.bio || '');
  const [interests, setInterests] = useState(user?.interests || []);
  const [currentInterestInput, setCurrentInterestInput] = useState('');
  const [goal, setGoal] = useState(user?.goal || '');
  const [city, setCity] = useState(user?.location || '');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');


  const [currentPhotos, setCurrentPhotos] = useState(user?.photos || []);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (user?.photos) {
      setCurrentPhotos(user.photos);
    }
  }, [user]);

  const profilePhotoUrl = currentPhotos.length > 0 ? `${import.meta.env.VITE_BACKEND_URL}${currentPhotos[mainPhotoIndex]}` : null;

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setError('Photo size exceeds 6MB. Please choose a smaller photo.');
      setMsg('');
      return;
    }

    const formData = new FormData();
    formData.append('profilePhoto', file);

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'x-auth-token': localStorage.getItem('token'),
        },
      };
      const res = await axios.post('/api/profile/upload-photo', formData, config);
      setMsg(res.data.msg || 'Photo uploaded successfully!');
      setError('');
      setCurrentPhotos(prevPhotos => [...prevPhotos, res.data.filePath]);
    } catch (err) {
      setError(err.response?.data?.msg || 'Photo upload failed.');
      setMsg('');
    }
  };

  const handleDeletePhoto = async (indexToDelete) => {
    try {
      const config = {
        headers: {
          'x-auth-token': localStorage.getItem('token'),
        },
      };

      await axios.delete(`/api/profile/photo/${indexToDelete}`, config);
      setMsg('Photo deleted successfully!');
      setError('');
      await loadUser();

    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to delete photo.');
      setMsg('');
    }
  };

  const handleAddInterest = (event) => {
    if (event.key === 'Enter' && currentInterestInput.trim() !== '') {
      event.preventDefault();
      const newInterest = currentInterestInput.trim();
      if (!interests.includes(newInterest)) {
        setInterests([...interests, newInterest]);
      }
      setCurrentInterestInput('');
    }
  };

  const handleRemoveInterest = (interestToRemove) => {
    setInterests(interests.filter(interest => interest !== interestToRemove));
  };

  const handleSave = useProfileUpdate(loadUser, navigate, aboutMe, interests, goal, city, currentPhotos, setMsg, setError);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <Link to="/settings" style={styles.backButton}>&larr;</Link>
        <h2 style={styles.headerTitle}>✍️ Edit Profile</h2>
        <div style={styles.placeholderRight}></div>
      </div>


      <div style={styles.mainContent}>


        <div style={styles.profilePhotoContainer}>
          <div
            style={{ ...styles.mainProfileImageWrapper, backgroundImage: `url(${profilePhotoUrl})` }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {!profilePhotoUrl && <div style={styles.placeholderImage}>No Photo</div>}
            {profilePhotoUrl && isHovered && (
              <div style={styles.overlay}>
                <button style={styles.deletePhotoButton} onClick={() => handleDeletePhoto(mainPhotoIndex)}>
                  <span style={styles.trashIcon}>🗑️</span>
                </button>
              </div>
            )}
          </div>
          <input
            type="file"
            id="upload-photo-input"
            style={{ display: 'none' }}
            onChange={handleFileChange}
            accept="image/*"
          />
          <button
            onClick={() => document.getElementById('upload-photo-input').click()}
            style={styles.addPhotoButton}
          >
            Add Photo
          </button>
          <div style={styles.smallPhotoThumbnails}>
            {currentPhotos.map((photo, index) => (
              <div
                key={photo}
                style={{ ...styles.smallPhoto, backgroundImage: `url(${import.meta.env.VITE_BACKEND_URL}${photo})` }}
                onClick={() => setMainPhotoIndex(index)}
              ></div>
            ))}
          </div>
        </div>

        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>
            <span style={styles.sectionIcon}>❤️</span> About Me
          </h2>
          <textarea
            style={styles.textarea}
            value={aboutMe}
            onChange={(e) => setAboutMe(e.target.value)}
            placeholder="Tell us about yourself..."
            rows="4"
          ></textarea>
        </div>

        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>
            <span style={styles.sectionIcon}>🪢</span> Interests
          </h2>
          <input
            type="text"
            style={styles.input}
            value={currentInterestInput}
            onChange={(e) => setCurrentInterestInput(e.target.value)}
            onKeyDown={handleAddInterest}
            placeholder="e.g. Tennis, Fishing, Street Photo (Press Enter)"
          />
          <div style={styles.interestsContainer}>
            {interests.map((interest, index) => (
              <div key={index} style={styles.interestPill}>
                {interest}
                <span style={styles.removeInterestIcon} onClick={() => handleRemoveInterest(interest)}>&times;</span>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>
            <span style={styles.sectionIcon}>🔎</span> I am looking for
          </h2>
          <select
            style={styles.select}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          >
            {goals.map((option) => (
              <option key={option.value} value={option.value} disabled={option.value === ''}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>
            <span style={styles.sectionIcon}>📍</span> City
          </h2>
          <input
            type="text"
            style={styles.input}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. New York"
          />
        </div>

        <button style={styles.saveButton} onClick={handleSave}>Save Changes</button>
        {msg && <p style={styles.messageSuccess}>{msg}</p>}
        {error && <p style={styles.messageError}>{error}</p>}
      </div>


      <div style={styles.bottomNavBar}>
        <Link to="/profile" style={styles.navProfilePhotoContainer}>
          {profilePhotoUrl ? (
            <img src={profilePhotoUrl} alt="Nav Profile" style={styles.navProfileImage} />
          ) : (
            <div style={styles.placeholderNavImage}></div>
          )}
        </Link>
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
  backButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'white',
    fontSize: '2em',
    cursor: 'pointer',
    textDecoration: 'none',
    padding: '0 10px',
  },
  headerTitle: {
    color: 'white',
    margin: '0',
    fontSize: '1.5em',
  },
  placeholderRight: {
    width: '40px',
  },
  mainContent: {
    flex: 1,
    padding: '20px',
    maxWidth: '1920px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  profilePhotoContainer: {
    width: '100%',
    maxWidth: '600px',
    marginBottom: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  mainProfileImageWrapper: {
    width: '100%',
    height: '300px',
    backgroundColor: '#ccc',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,
    transition: 'opacity 0.3s ease',
  },
  deletePhotoButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    border: 'none',
    borderRadius: '50%',
    width: '50px',
    height: '50px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '1.5em',
    color: '#DC3545',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 1)',
      transform: 'scale(1.05)',
    },
    '&:active': {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      transform: 'scale(0.95)',
    },
  },
  trashIcon: {
    lineHeight: 1,
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ccc',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#666',
    fontSize: '1.2em',
  },
  addPhotoButton: {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '1em',
    fontWeight: 'bold',
    marginTop: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      transform: 'scale(1.01)',
    },
    '&:active': {
      transform: 'scale(0.99)',
    },
  },
  smallPhotoThumbnails: {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  smallPhoto: {
    width: '70px',
    height: '70px',
    backgroundColor: '#eee',
    borderRadius: '5px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  sectionContainer: {
    backgroundColor: '#5FB7EA',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    color: 'white',
    width: '100%',
    maxWidth: '600px',
  },
  sectionHeading: {
    fontSize: '1.5em',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'bold',
  },
  sectionIcon: {
    fontSize: '1.2em',
    marginRight: '10px',
    color: '#FF69B4',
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
  removeInterestIcon: {
    cursor: 'pointer',
    fontSize: '1.2em',
    fontWeight: 'bold',
    color: '#E91E63',
    opacity: 0.7,
    transition: 'opacity 0.2s ease',
  },
  textarea: {
    width: '100%',
    padding: '15px',
    border: '1px solid #FFFFFF',
    borderRadius: '5px',
    fontSize: '1em',
    outline: 'none',
    backgroundColor: '#FFFFFF',
    color: '#333333',
    resize: 'vertical',
  },
  input: {
    width: '100%',
    padding: '15px',
    border: '1px solid #FFFFFF',
    borderRadius: '5px',
    fontSize: '1em',
    outline: 'none',
    backgroundColor: '#FFFFFF',
    color: '#333333',
  },
  select: {
    width: '100%',
    padding: '15px',
    border: '1px solid #FFFFFF',
    borderRadius: '5px',
    fontSize: '1em',
    outline: 'none',
    backgroundColor: '#FFFFFF',
    color: '#333333',
    WebkitAppearance: 'none',
    MozAppearance: 'none',
    appearance: 'none',
    backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292%22%20height%3D%22292%22%3E%3Cpath%20fill%3D%22%23000000%22%20d%3D%22M283.5%2C82.5%20C277.6%2C76.6%20267.8%2C76.6%20261.9%2C82.5%20L146%2C198.4%20L30.1%2C82.5%20C24.2%2C76.6%2014.4%2C76.6%208.5%2C82.5%20C2.6%2C88.4%202.6%2C98.2%208.5%2C104.1%20L140.2%2C235.8%20C146%2C241.6%20155.8%2C241.6%20161.7%2C235.8%20L283.5%2C114.1%20C289.4%2C108.2%20289.4%2C98.4%20283.5%2C92.5%20Z%22%2F%3E%3C%2Fsvg%3E")',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 15px top 50%',
    backgroundSize: '12px',
  },
  saveButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '20px',
    fontWeight: 'bold',
    maxWidth: '600px',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      transform: 'scale(1.01)',
    },
    '&:active': {
      transform: 'scale(0.99)',
    },
  },
  messageSuccess: {
    color: '#D4EDDA',
    backgroundColor: '#28A745',
    padding: '10px',
    borderRadius: '5px',
    marginTop: '15px',
    textAlign: 'center',
    fontWeight: 'bold',
    maxWidth: '600px',
    width: '100%',
  },
  messageError: {
    color: '#F8D7DA',
    backgroundColor: '#DC3545',
    padding: '10px',
    borderRadius: '5px',
    marginTop: '15px',
    textAlign: 'center',
    fontWeight: 'bold',
    maxWidth: '600px',
    width: '100%',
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

export default EditProfile;
