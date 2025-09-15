import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const { token } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const res = await axios.post(`http://localhost:5001/api/reset-password/${token}`, { newPassword: password });
      setMsg(res.data.msg); 
      setError('');
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.response.data.msg || 'Error resetting password');
      setMsg('');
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
          <h2 style={styles.rightHeading}>Reset Your Password</h2>
          <p style={styles.rightSubHeading}>Enter your new password below.</p>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <div style={styles.formGroup}>
              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={styles.input}
              />
            </div>
            <button type="submit" style={styles.button}>Reset Password</button>
          </form>
          {msg && <p style={styles.messageSuccess}>{msg}</p>}
          {error && <p style={styles.messageError}>{error}</p>}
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
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginBottom: '20px',
  },
  formGroup: {
    marginBottom: '0',
    textAlign: 'left',
  },
  input: {
    width: '100%',
    padding: '15px',
    border: '1px solid #DDDDDD',
    borderRadius: '5px',
    fontSize: '1em',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    backgroundColor: '#F8F8F8',
    color: '#333333',
  },
  button: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#CCCCCC',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '20px',
    transition: 'background-color 0.3s ease',
    fontWeight: 'bold',
  },
  messageSuccess: {
    marginTop: '15px',
    color: 'green',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  messageError: {
    marginTop: '15px',
    color: 'red',
    fontWeight: 'bold',
    textAlign: 'center',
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
    input: {
      padding: '12px',
    },
    button: {
      padding: '12px',
    },
  },
};

export default ResetPassword;
