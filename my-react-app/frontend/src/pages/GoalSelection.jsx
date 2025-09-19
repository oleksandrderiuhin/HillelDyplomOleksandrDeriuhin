import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { goals } from '../constants';

const GoalSelection = () => {
  const [selectedGoal, setSelectedGoal] = useState('');
  const [msg, setMsg] = useState('');
  const { token, loadUser } = useAuth();
  const navigate = useNavigate();

  const handleGoalChange = (e) => {
    setSelectedGoal(e.target.value);
    setMsg('');
  };

  const handleSubmit = async () => {
    if (!selectedGoal) {
      setMsg('Please select your dating goal.');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
      };

      const res = await axios.put('/api/profile', { goal: selectedGoal }, config);
      setMsg(res.data.msg || 'Dating goal saved successfully!');

      loadUser();

      navigate('/registration-success');
    } catch (err) {
      console.error('Goal update error:', err.response?.data?.msg || err.message);
      setMsg(err.response?.data?.msg || 'Failed to save dating goal.');
    }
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
          <h2 style={styles.rightHeading}>Registration on Twingle</h2>
          <p style={styles.rightSubHeading}>Sign up that to find partner</p>
          <p style={styles.stepIndicator}>3 step (Your Goals)</p>

          <div style={styles.formGroup}>
            <select
              value={selectedGoal}
              onChange={handleGoalChange}
              style={styles.select}
              required
            >
              {goals.map((option) => (
                <option key={option.value} value={option.value} disabled={option.value === ''}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSubmit}
            style={selectedGoal ? styles.activeButton : styles.inactiveButton}
            disabled={!selectedGoal}
          >
            Continue
          </button>

          {msg && <p style={styles.message}>{msg}</p>}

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
    marginBottom: '5px',
  },
  stepIndicator: {
    fontSize: '0.9em',
    color: '#666666',
    marginBottom: '30px',
    fontWeight: 'bold',
  },
  formGroup: {
    marginBottom: '20px',
    width: '100%',
  },
  select: {
    width: '100%',
    padding: '15px',
    border: '1px solid #DDDDDD',
    borderRadius: '5px',
    fontSize: '1em',
    color: '#333333',
    backgroundColor: 'white',
    appearance: 'none',
    backgroundImage: `url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292%22%20height%3D%22292%22%3E%3Cpath%20fill%3D%22%23007BFF%22%20d%3D%22M287%2069L146%20208%205%2069h282z%22%2F%3E%3C%2Fsvg%3E')`, 
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 15px top 50%',
    backgroundSize: '12px auto',
    cursor: 'pointer',
    outline: 'none',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  },
  button: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '20px',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    fontWeight: 'bold',
    '&:hover': {
      backgroundColor: '#E91E63',
      transform: 'scale(1.01)',
    },
    '&:active': {
      backgroundColor: '#C2185B',
      transform: 'scale(0.99)',
    },
  },
  activeButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '20px',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    fontWeight: 'bold',
    '&:hover': {
      backgroundColor: '#0056b3',
      transform: 'scale(1.01)',
    },
    '&:active': {
      backgroundColor: '#004085',
      transform: 'scale(0.99)',
    },
  },
  inactiveButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#CCCCCC',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'not-allowed',
    marginTop: '20px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      transform: 'scale(1.01)',
    },
    '&:active': {
      transform: 'scale(0.99)',
    },
  },
  message: {
    marginTop: '15px',
    color: 'red',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  linkTextRight: {
    marginTop: '20px',
    color: '#666666',
    fontSize: '0.9em',
    textAlign: 'center',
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
    select: {
      padding: '12px',
    },
    button: {
      padding: '12px',
    },
    activeButton: {
      padding: '12px',
    },
    inactiveButton: {
      padding: '12px',
    },
    linkTextRight: {
      fontSize: '0.8em',
    },
  },
};

export default GoalSelection;
