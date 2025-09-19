import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Matches = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMatches = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          'x-auth-token': localStorage.getItem('token'),
        },
      };
      const res = await axios.get('/api/matches/mutual', config);
      setMatches(res.data);
    } catch (err) {
      console.error("Error fetching matches:", err);
      setError(err.response?.data?.msg || 'Failed to fetch matches.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMatches();
  }, []);

  const navProfilePhoto = user?.photos && user.photos.length > 0 ? `${import.meta.env.VITE_BACKEND_URL}${user.photos[0]}` : null;

  if (loading) {
    return <div style={styles.loadingContainer}>Loading matches...</div>;
  }

  if (error) {
    return <div style={styles.errorContainer}>Error: {error}</div>;
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <Link to="/swipe-match" style={styles.backButton}>&larr;</Link> {/* Back arrow */}
        <h2 style={styles.headerTitle}>❤️ Matches</h2>
        <div style={styles.placeholderRight}></div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {matches.length === 0 ? (
          <div style={styles.noMatchesContainer}>
            <h2>No matches yet!</h2>
            <p>Keep swiping to find new connections.</p>
            <button onClick={() => navigate('/swipe-match')} style={styles.findMatchesButton}>Find Matches</button>
          </div>
        ) : (
          <div style={styles.matchesGrid}>
            {matches.map((match) => (
              <div key={match._id} style={styles.matchCard}>
                <img 
                  src={match.photos && match.photos.length > 0 ? `${import.meta.env.VITE_BACKEND_URL}${match.photos[0]}` : 'placeholder.jpg'} 
                  alt={match.fullName}
                  style={styles.matchImage}
                />
                <h3 style={styles.matchName}>{match.fullName}</h3>
                <p style={styles.matchDetails}>{match.age} {match.location && `, ${match.location}`}</p>
                <button onClick={() => navigate(`/chat/${match._id}`)} style={styles.chatButton}>Chat</button>
              </div>
            ))}
          </div>
        )}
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
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    gap: '20px',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 'calc(100vh - 145px)', 
    fontSize: '2em',
    color: '#333',
  },
  errorContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 'calc(100vh - 145px)',
    fontSize: '1.5em',
    color: '#E74C3C',
  },
  noMatchesContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#FFFFFF',
    borderRadius: '15px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
    height: '300px',
  },
  findMatchesButton: {
    backgroundColor: '#FF69B4',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1em',
    fontWeight: 'bold',
    marginTop: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: '#E91E63',
      transform: 'scale(1.01)',
    },
    '&:active': {
      backgroundColor: '#C2185B',
      transform: 'scale(0.99)',
    },
  },
  matchesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '20px',
    width: '100%',
    maxWidth: '800px',
    justifyContent: 'center',
  },
  matchCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '15px',
    textAlign: 'center',
  },
  matchImage: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '10px',
    border: '3px solid #FF69B4',
  },
  matchName: {
    fontSize: '1.1em',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '5px',
  },
  matchDetails: {
    fontSize: '0.9em',
    color: '#666',
    marginBottom: '10px',
  },
  chatButton: {
    backgroundColor: '#007BFF',
    color: 'white',
    padding: '8px 15px',
    borderRadius: '20px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.9em',
    fontWeight: 'bold',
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

export default Matches;
