import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { validateEmail } from '../utils/validation';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');


  const [emailFocused, setEmailFocused] = useState(false);
  const [emailError, setEmailError] = useState('');

  const isFormValid = () => {
    return !validateEmail(email);
  };

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    setEmailError(validateEmail(newEmail));
    setMsg('');
    setError('');
  };

  const getInputBorder = (isFocused, hasError, value) => {
    if (hasError) {
      return '1px solid red';
    } else if (isFocused) {
      return '1px solid #007BFF';
    } else if (value && !hasError) {
      return '1px solid green';
    } else {
      return '1px solid #DDDDDD';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    handleEmailChange({ target: { value: email } });

    if (!isFormValid()) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5001/api/forgot-password', { email });
      setMsg(res.data.msg);
      setError('');
    } catch (err) {
      setError(err.response?.data?.msg || 'Error sending password reset email');
      setMsg('');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <div style={styles.brandingContent}>
          <div style={styles.logoContainer}>
            <span style={styles.heartIcon}>&#x2764;</span>
            <h1 style={styles.brandName}>Twingle</h1>
          </div>
          <p style={styles.slogan}>Find your perfect match today</p>
        </div>
      </div>
      <div style={styles.rightPanel}>
        <h2 style={styles.rightHeading}>Forgot Password</h2>
        <p style={styles.rightSubHeading}>Enter your email to reset your password</p>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={handleEmailChange}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(emailFocused, emailError, email)}}
              />
              {emailError && <p style={styles.errorText}>{emailError}</p>}
            </div>
            <button type="submit" style={isFormValid() ? styles.activeButton : styles.button} disabled={!isFormValid()}>Request Reset Link</button>
          </form>
          {msg && <p style={styles.messageSuccess}>{msg}</p>}
          {error && <p style={styles.messageError}>{error}</p>}
          <p style={styles.linkTextRight}>
            Remembered your password? <Link to="/login" style={styles.linkRight}>Login here</Link>
          </p>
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
  leftPanel: {
    flex: 1.5,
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
  rightPanel: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    display: 'flex',
    flexDirection: 'column', 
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
    cursor: 'not-allowed',
    marginTop: '20px',
    transition: 'background-color 0.3s ease',
    fontWeight: 'bold',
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
  errorText: {
    color: 'red',
    fontSize: '0.85em',
    marginTop: '5px',
    marginLeft: '5px',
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
    input: {
      padding: '12px',
    },
    button: {
      padding: '12px',
    },
    linkTextRight: {
      fontSize: '0.8em',
    },
  },
};

export default ForgotPassword;
