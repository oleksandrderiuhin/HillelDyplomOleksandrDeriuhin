import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const RegistrationSuccess = () => {
  const navigate = useNavigate();

  const handleContinue = () => {

    navigate('/profile');
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPane}>
        <div style={styles.brandingContent}>
          <div style={styles.logoContainer}>
            <span style={styles.heartIcon}>&#x2764;</span>
            <h1 style={styles.brandName}>Twingle</h1>
          </div>
          <p style={styles.slogan}>Find your perfect match today</p>
        </div>
      </div>
      <div style={styles.rightPane}>
        <div style={styles.contentWrapper}>
          <div style={styles.textAndButtonContainer}>
            <div>
              <h2 style={styles.rightHeading}>Success Registrations</h2>
              <p style={styles.rightSubHeading}>Good luck to find partner</p>
            </div>

            <div style={styles.arrowButtonContainer}>
              <button onClick={handleContinue} style={styles.arrowButton}>
                &rarr;
              </button>
            </div>
          </div>

          <p style={styles.linkTextRight}>
            Already have an account? <Link to="/login" style={styles.linkRight}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    height: '100vh',
    width: '100vw',
  },
  leftPane: {
    flex: 1,
    backgroundColor: '#5FB7EA',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    flexDirection: 'column',
    color: 'white',
    textAlign: 'center',
  },
  brandingContent: {
    padding: '20px',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '10px',
  },
  heartIcon: {
    fontSize: '3em',
    color: '#FF69B4',
    marginRight: '10px',
  },
  brandName: {
    fontSize: '3em',
    color: '#FF69B4',
    margin: 0,
    fontWeight: 'bold',
  },
  slogan: {
    fontSize: '1.5em',
    margin: 0,
    fontWeight: 'normal',
  },
  rightPane: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  contentWrapper: {
    width: '100%',
    maxWidth: '450px',
    textAlign: 'left',
    padding: '0 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  textAndButtonContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: '30px',
  },
  rightHeading: {
    fontSize: '2.2em',
    marginBottom: '10px',
    color: '#DC3545',
    fontWeight: 'bold',
  },
  rightSubHeading: {
    fontSize: '1em',
    color: '#666666',
    marginBottom: '0',
  },
  arrowButtonContainer: {

    display: 'flex',
    justifyContent: 'center',

  },
  arrowButton: {
    width: '60px',
    height: '60px',
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '2em',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'background-color 0.3s ease',
    fontWeight: 'bold',
  },
  linkTextRight: {
    marginTop: 'auto',
    color: '#666666',
    fontSize: '0.9em',
    textAlign: 'center',
    width: '100%',
  },
  linkRight: {
    color: '#007BFF',
    textDecoration: 'none',
    fontWeight: 'bold',
    marginLeft: '5px',
  },

  '@media (max-width: 768px)': {
    container: {
      flexDirection: 'column',
    },
    leftPane: {
      height: '200px',
      flex: 'none',
      padding: '10px',
    },
    rightPane: {
      flex: 1,
      padding: '10px',
    },
    contentWrapper: {
      padding: '20px',
      maxWidth: '90%',
      alignItems: 'center',
    },
    textAndButtonContainer: {
      flexDirection: 'column',
      alignItems: 'center',
      marginBottom: '20px',
    },
    brandName: {
      fontSize: '2em',
    },
    slogan: {
      fontSize: '1em',
    },
    rightHeading: {
      fontSize: '2em',
    },
    arrowButton: {
      width: '50px',
      height: '50px',
      fontSize: '1.5em',
    },
    linkTextRight: {
      fontSize: '0.8em',
    },
  },
};

export default RegistrationSuccess;
