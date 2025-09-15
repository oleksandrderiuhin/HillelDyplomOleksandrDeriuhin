import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validation';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');


  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');


  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const isFormValid = () => {

    return email.trim() !== '' && password.trim() !== '' && !emailError && !passwordError;
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    const errorMsg = validateEmail(value);
    setEmailError(errorMsg);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (value.trim() === '') {
      setPasswordError('Password is required.');
    } else {
      setPasswordError('');
    }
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
    handlePasswordChange({ target: { value: password } });

    if (!isFormValid()) {
      setMsg('Please fill in all required fields.');
      return;
    }

    const { success, message } = await login(email, password);
    if (success) {
      setMsg(message);
      setTimeout(() => navigate('/profile'), 1500);
    } else {
      setMsg(message || 'Login failed. Please check your credentials.');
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
        <div style={styles.contentWrapper}>
          <h2 style={styles.rightHeading}>Login</h2>
          <p style={styles.rightSubHeading}>Find your perfect match today!</p>
          {msg && <p style={styles.message}>{msg}</p>}
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={handleEmailChange}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(emailFocused, emailError, email)}}
              />
          
            </div>
            <div style={styles.formGroupPassword}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={handlePasswordChange}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(passwordFocused, passwordError, password)}}
              />
              <span
                style={styles.passwordToggleIcon}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '🔒'}
              </span>
              {passwordError && <p style={styles.errorText}>{passwordError}</p>}
            </div>
            <button type="submit" style={isFormValid() ? styles.activeButton : styles.button} disabled={!isFormValid()}>Login</button>
          </form>
          <p style={styles.linkTextRight}>
            Don't have an account? <Link to="/register" style={styles.linkRight}>Sign up</Link>
          </p>
          <p style={styles.linkTextRight}>
            <Link to="/forgot-password" style={styles.linkRight}>Forgot Password?</Link>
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
    paddingRight: '40px',
  },

  formGroupPassword: {
    marginBottom: '0',
    textAlign: 'left',
    position: 'relative',
  },
  passwordToggleIcon: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    color: '#666',
    fontSize: '1.2em',
  },
  errorText: {
    color: 'red',
    fontSize: '0.85em',
    marginTop: '5px',
    marginLeft: '5px',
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
  // Responsive styles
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
    heading: {
      fontSize: '2em',
    },
    input: {
      padding: '12px',
    },
    button: {
      padding: '12px',
    },
    activeButton: {
      padding: '12px',
    },
    linkTextRight: {
      fontSize: '0.8em',
    },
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
  leftPanelImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: '0.8',
  },
  rightPanel: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
};

export default Login;
