import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { useSpring, animated } from '@react-spring/web';
import { useGesture } from '@use-gesture/react';
import FilterModal from '../components/FilterModal';

const SwipeMatch = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState([]);
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cardKey, setCardKey] = useState(0); 
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    city: '',
    minAge: '',
    maxAge: '',
    gender: '',
    interests: '',
    goal: '',
  });

  const currentProfile = profiles[currentProfileIndex];
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const fetchProfiles = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          'x-auth-token': localStorage.getItem('token'),
        },
      };
      const res = await axios.get('/api/matches/potential', config);
      setProfiles(res.data);
      setCurrentProfileIndex(0);
      setCurrentPhotoIndex(0);
      setCardKey(prevKey => prevKey + 1); 
    } catch (err) {
      console.error("Error fetching profiles:", err);
      setError(err.response?.data?.msg || 'Failed to fetch profiles.');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    console.log('Applying filters:', newFilters);
    fetchProfiles(); 
  };

  useEffect(() => {
    fetchProfiles();
  }, [filters]); 


  const goToNextPhoto = () => {
    if (currentProfile && currentProfile.photos.length > 0) {
      setCurrentPhotoIndex((prevIndex) => (prevIndex + 1) % currentProfile.photos.length);
    }
  };

  const goToPrevPhoto = () => {
    if (currentProfile && currentProfile.photos.length > 0) {
      setCurrentPhotoIndex((prevIndex) => (prevIndex - 1 + currentProfile.photos.length) % currentProfile.photos.length);
    }
  };


  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const handleSwipeAction = async (actionType) => {
    if (!currentProfile) return;

    try {
      const config = {
        headers: {
          'x-auth-token': localStorage.getItem('token'),
        },
      };
      await axios.post(`/api/matches/${actionType}`, { targetUserId: currentProfile._id }, config);
      console.log(`${actionType}d user ${currentProfile._id}`);
      

      if (currentProfileIndex < profiles.length - 1) {
        setCurrentProfileIndex(prevIndex => prevIndex + 1);
        setCurrentPhotoIndex(0);
        setIsExpanded(false);
        setCardKey(prevKey => prevKey + 1); 
      } else {

        fetchProfiles();
      }
    } catch (err) {
      console.error(`Error ${actionType}ing user:`, err);
      setError(err.response?.data?.msg || `Failed to ${actionType} user.`);
    }
  };

  const handleLike = () => handleSwipeAction('like');
  const handleDislike = () => handleSwipeAction('dislike');

  const currentPhotoUrl = currentProfile?.photos && currentProfile.photos.length > 0 
    ? `${import.meta.env.VITE_BACKEND_URL}${currentProfile.photos[currentPhotoIndex]}` 
    : '';


  const navProfilePhoto = user?.photos && user.photos.length > 0 ? `${import.meta.env.VITE_BACKEND_URL}${user.photos[0]}` : null;

  const [{ x, y, rot, scale }, api] = useSpring(() => ({ x: 0, y: 0, rot: 0, scale: 1 }));

  const bind = useGesture({
    onDrag: ({ down, movement: [mx], direction: [vx], velocity }) => {
      const trigger = velocity > 0.2; 
      const dir = vx < 0 ? -1 : 1; 

      if (!down && trigger) {
        if (dir === 1) {
          handleLike();
        } else {
          handleDislike();
        }


        api.start({ x: 0, y: 0, rot: 0, scale: 1, immediate: false });
      } else {
        api.start({
          x: down ? mx : 0,
          rot: down ? mx / 100 : 0,
          scale: down ? 1.05 : 1,
          immediate: down,
        });
      }
    },
  });

  useEffect(() => {

    api.start({ x: 0, y: 0, rot: 0, scale: 1, immediate: true });
  }, [currentProfile, api]);

  if (loading) {
    return <div style={styles.loadingContainer}>Loading potential matches...</div>;
  }

  if (error) {
    return <div style={styles.errorContainer}>Error: {error}</div>;
  }

  if (!currentProfile) {
    return (
      <div style={styles.container}>

        <div style={styles.header}>
          <Link to="/swipe-match" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={styles.headerLeft}>
              <span style={styles.heartIcon}>❤️</span>
              <span style={styles.appName}>Twingle</span>
            </div>
          </Link>
          <div style={styles.headerMiddle}>
            <div style={styles.matchHeader}>
              <span style={styles.matchText}>Swipe</span>
            </div>
          </div>
          <div style={styles.headerRight}>
            <Link to="/settings" style={styles.settingsButton}>
              <span style={styles.settingsIcon}>&#x2699;</span>
            </Link>
          </div>
        </div>

        <div style={styles.noProfilesContainer}>
          <h2>No more profiles to show right now.</h2>
          <p>Come back later or adjust your filter settings.</p>
          <button onClick={fetchProfiles} style={styles.refreshButton}>Refresh</button>
        </div>

        <div style={styles.bottomNavBar}>
          <Link to="/profile" style={styles.navProfilePhotoContainer}>
            {navProfilePhoto ? (
              <img src={navProfilePhoto} alt="Nav Profile" style={styles.navProfileImage} />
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
  }

  return (
    <div style={styles.container}>

      <div style={styles.header}>
        <Link to="/swipe-match" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={styles.headerLeft}>
            <span style={styles.heartIcon}>❤️</span>
            <span style={styles.appName}>Twingle</span>
          </div>
        </Link>
        <div style={styles.headerMiddle}>
          <div style={styles.matchHeader}>
            <span style={styles.matchText}>Swipe</span>
          </div>
          <button style={styles.filterRoundButton} onClick={() => setIsFilterModalOpen(true)}> 
            <span style={styles.filterRoundButtonIcon}>&#9679;&#9679;&#9679;</span>
          </button>
        </div>
        <div style={styles.headerRight}>
          <Link to="/settings" style={styles.settingsButton}>
            <span style={styles.settingsIcon}>&#x2699;</span>
          </Link>
        </div>
      </div>


      <div style={styles.mainContent}>
        <animated.div
          {...bind()}
          key={cardKey}
          style={{
            ...styles.profileCard,
            transform: 'perspective(1000px)',
            x,
            y,
            rotateZ: rot,
            scale,
              touchAction: 'none', 
          }}
        >

          <div style={styles.photoContainer}>
            {currentProfile.photos && currentProfile.photos.length > 0 ? (
              <img
                src={currentPhotoUrl}
                alt={`${currentProfile.fullName}'s photo`}
                style={styles.profilePhoto}
              />
            ) : (
              <div style={styles.placeholderImage}>No Photo</div>
            )}
            {currentProfile.photos && currentProfile.photos.length > 1 && (
              <>
                <div style={styles.photoNavLeft} onClick={goToPrevPhoto}></div>
                <div style={styles.photoNavRight} onClick={goToNextPhoto}></div>
                <div style={styles.photoIndicators}>
                  {currentProfile.photos.map((_, idx) => (
                    <span
                      key={idx}
                      style={{
                        ...styles.photoIndicator,
                        backgroundColor: idx === currentPhotoIndex ? '#FF69B4' : 'rgba(255, 255, 255, 0.5)',
                      }}
                    ></span>
                  ))}
                </div>
              </>
            )}
          </div>


          <div style={isExpanded ? styles.infoSectionExpanded : styles.infoSectionCollapsed}>
            <div style={styles.nameAgeContainer}>
              <span style={styles.name}>{currentProfile.fullName || 'N/A'},</span>
              <span style={styles.age}>{currentProfile.age || 'N/A'}</span>
              {currentProfile.city && <span style={styles.cityText}>{currentProfile.city}</span>}
              {isExpanded && (
                <span style={styles.expandCollapseIcon} onClick={toggleExpand}>&#9650;</span>
              )} {!isExpanded && (
                <span style={styles.expandCollapseIcon} onClick={toggleExpand}>&#9660;</span>
              )}
            </div>

            {!isExpanded && (
              <div style={styles.bioExcerpt}>{currentProfile.bio ? `${currentProfile.bio.substring(0, 100)}...` : 'No bio available.'}</div>
            )}

            {isExpanded && (
              <div style={styles.expandedContent}>
                <div style={styles.aboutMeSection}>
                  <h3 style={styles.sectionTitle}>❤️ About Me</h3>
                  <p style={styles.sectionContent}>{currentProfile.bio || 'No bio available.'}</p>
                </div>

                <div style={styles.lookingForSection}>
                  <h3 style={styles.sectionTitle}>🔎 I am looking for</h3>
                  <span style={styles.goalPill}>{currentProfile.goal || 'Not set'}</span>
                </div>

                <div style={styles.interestsSection}>
                  <h3 style={styles.sectionTitle}>🪢 Interests</h3>
                  <div style={styles.interestsContainer}>
                    {currentProfile.interests && currentProfile.interests.length > 0 ? (
                      currentProfile.interests.map((interest, index) => (
                        <div key={index} style={styles.interestPill}>
                          {interest}
                        </div>
                      ))
                    ) : (
                      <p style={styles.sectionContent}>No interests listed.</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </animated.div>


        <div style={styles.actionButtons}>
          <button style={styles.skipButton} onClick={handleDislike}><span style={styles.icon}>✕</span></button>
          <button style={styles.likeButton} onClick={handleLike}><span style={styles.icon}>❤️</span></button>
        </div>
      </div>


      <div style={styles.bottomNavBar}>
        <Link to="/profile" style={styles.navProfilePhotoContainer}>
          {navProfilePhoto ? (
            <img src={navProfilePhoto} alt="Nav Profile" style={styles.navProfileImage} />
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
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilters={handleApplyFilters}
        initialFilters={filters}
      />
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#F0F2F5',
    fontFamily: 'Arial, sans-serif',
    position: 'relative',
    paddingTop: '60px',
    paddingBottom: '85px',
    width: '100vw',
    overflowX: 'hidden',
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
    alignItems: 'center',
    gap: '15px',
  },
  matchHeader: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '8px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#007BFF',
    fontWeight: 'bold',
    fontSize: '1.2em',
  },
  matchText: {

  },
  filterIcon: {
    color: '#007BFF',
    fontSize: '0.8em',
  },
  filterButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '0',
    fontSize: '0.8em',
  },
  filterRoundButton: {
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
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    marginRight: '0px',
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
  filterRoundButtonIcon: {
    color: 'white',
    fontSize: '1.2em',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    width: 'auto',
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
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '15px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  photoContainer: {
    width: '100%',
    height: '450px',
    position: 'relative',
    backgroundColor: '#f0f0f0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profilePhoto: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  photoNavLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '50%',
    height: '100%',
    cursor: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'30\' height=\'30\' viewBox=\'0 0 24 24\' fill=\'%23fff\'><path d=\'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z\'/></svg>") 15 15, auto',
    zIndex: 10,
  },
  photoNavRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: '50%',
    height: '100%',
    cursor: 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'30\' height=\'30\' viewBox=\'0 0 24 24\' fill=\'%23fff\'><path d=\'M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z\'/></svg>") 15 15, auto',
    zIndex: 10,
  },
  photoIndicators: {
    position: 'absolute',
    top: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '5px',
    zIndex: 15,
  },
  photoIndicator: {
    width: '25px',
    height: '4px',
    borderRadius: '2px',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  infoSectionCollapsed: {
    padding: '15px 20px',
    backgroundColor: '#FFFFFF',
    position: 'relative',
    minHeight: '100px',
    transition: 'min-height 0.3s ease-out',
  },
  infoSectionExpanded: {
    padding: '15px 20px',
    backgroundColor: '#FFFFFF',
    position: 'relative',
    minHeight: '350px',
    transition: 'min-height 0.3s ease-in',
    height: 'auto',
  },
  nameAgeContainer: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '10px',
    fontSize: '1.6em',
    fontWeight: 'bold',
    color: '#333',
    position: 'relative',
  },
  name: {
    marginRight: '5px',
  },
  age: {
    color: '#666',
  },
  cityText: {
    color: '#666',
    fontSize: '0.9em',
    marginLeft: '10px',
  },
  expandCollapseIcon: {
    position: 'absolute',
    right: '0',
    top: '50%',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    fontSize: '1.2em',
    color: '#007BFF',
    padding: '5px',
  },
  bioExcerpt: {
    fontSize: '0.9em',
    color: '#666',
    lineHeight: '1.4',
  },
  expandedContent: {
    paddingTop: '10px',
  },
  aboutMeSection: {
    marginBottom: '15px',
  },
  lookingForSection: {
    marginBottom: '15px',
  },
  interestsSection: {
    marginBottom: '15px',
  },
  sectionTitle: {
    fontSize: '1em',
    color: '#333',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
    fontWeight: 'bold',
  },
  sectionContent: {
    fontSize: '0.9em',
    color: '#666',
    lineHeight: '1.4',
  },
  goalPill: {
    backgroundColor: '#FFD1DC',
    color: '#E91E63',
    padding: '5px 10px',
    borderRadius: '15px',
    display: 'inline-block',
    fontWeight: 'bold',
    fontSize: '0.85em',
  },
  interestsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  interestPill: {
    backgroundColor: '#FFD1DC',
    color: '#E91E63',
    padding: '5px 10px',
    borderRadius: '15px',
    display: 'inline-block',
    fontWeight: 'bold',
    fontSize: '0.85em',
  },
  actionButtons: {
    display: 'flex',
    gap: '30px',
    marginTop: '20px',
  },
  skipButton: {
    backgroundColor: '#CCCCCC',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '70px',
    height: '70px',
    fontSize: '3em',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: '#B0B0B0',
      transform: 'scale(1.05)',
    },
    '&:active': {
      backgroundColor: '#999999',
      transform: 'scale(0.95)',
    },
  },
  likeButton: {
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '70px',
    height: '70px',
    fontSize: '3em',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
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
  icon: {
    lineHeight: 1,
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
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '2em',
    color: '#333',
  },
  errorContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '1.5em',
    color: '#E74C3C',
  },
  noProfilesContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    textAlign: 'center',
    padding: '20px',
  },
  refreshButton: {
    backgroundColor: '#007BFF',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1em',
    fontWeight: 'bold',
    marginTop: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: '#0056b3',
      transform: 'scale(1.01)',
    },
    '&:active': {
      backgroundColor: '#004085',
      transform: 'scale(0.99)',
    },
  },
  placeholderImage: {
    fontSize: '1.5em',
    color: '#666',
    textAlign: 'center',
    padding: '20px',
  },
};

export default SwipeMatch;
