import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validateFullName, validatePassword, validateAge, validateCity } from '../utils/validation';
import PasswordStrengthIndicator from '../components/PasswordStrengthIndicator';

const Register = () => {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [gender, setGender] = useState('Male');
  const [msg, setMsg] = useState('');


  const [emailError, setEmailError] = useState('');
  const [fullNameError, setFullNameError] = useState('');
  const [passwordErrors, setPasswordErrors] = useState([]);
  const [rePasswordError, setRePasswordError] = useState('');
  const [ageError, setAgeError] = useState('');
  const [cityError, setCityError] = useState('');


  const [emailFocused, setEmailFocused] = useState(false);
  const [fullNameFocused, setFullNameFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [rePasswordFocused, setRePasswordFocused] = useState(false);
  const [ageFocused, setAgeFocused] = useState(false);
  const [cityFocused, setCityFocused] = useState(false);


  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const isFormValid = () => {
    const emailValid = !validateEmail(email);
    const fullNameValid = !validateFullName(fullName);
    const passwordValid = validatePassword(password).length === 0;
    const rePasswordValid = password === rePassword && rePassword !== '';
    const ageValid = !validateAge(age);
    const cityValid = !validateCity(city);
    const genderSelected = gender !== '';

    return emailValid && fullNameValid && passwordValid && rePasswordValid && ageValid && cityValid && genderSelected;
  };

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    setEmailError(validateEmail(newEmail));
  };

  const handleFullNameChange = (e) => {
    const newFullName = e.target.value;
    setFullName(newFullName);
    setFullNameError(validateFullName(newFullName));
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    setPasswordErrors(validatePassword(newPassword));
    if (rePassword) {
      setRePasswordError(newPassword !== rePassword ? 'Passwords do not match.' : '');
    }
  };

  const handleRePasswordChange = (e) => {
    const newRePassword = e.target.value;
    setRePassword(newRePassword);
    setRePasswordError(newRePassword !== password ? 'Passwords do not match.' : '');
  };

  const handleAgeChange = (e) => {
    const newAge = e.target.value;
    setAge(newAge);
    setAgeError(validateAge(newAge));
  };

  const handleCityChange = (e) => {
    const newCity = e.target.value;
    setCity(newCity);
    setCityError(validateCity(newCity));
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

    const emailValidationMsg = validateEmail(email);
    const fullNameValidationMsg = validateFullName(fullName);
    const passwordValidationErrors = validatePassword(password);
    const rePasswordValidationMsg = (password !== rePassword || !rePassword) ? 'Passwords do not match.' : '';
    const ageValidationMsg = validateAge(age);
    const cityValidationMsg = validateCity(city);
    const genderValidationMsg = gender === '' ? 'Please select your gender.' : '';

    setEmailError(emailValidationMsg);
    setFullNameError(fullNameValidationMsg);
    setPasswordErrors(passwordValidationErrors);
    setRePasswordError(rePasswordValidationMsg);
    setAgeError(ageValidationMsg);
    setCityError(cityValidationMsg);

    if (emailValidationMsg || fullNameValidationMsg || passwordValidationErrors.length > 0 || rePasswordValidationMsg || ageValidationMsg || cityValidationMsg || genderValidationMsg) {
      setMsg('Please correct the errors in the form.');
      return;
    }

    try {
      const { success, message } = await register(fullName, email, password, age, city, gender);
      if (success) {
        setMsg(message || 'Registration successful!');
        setTimeout(() => navigate('/upload-photo'), 2000);
      } else {
        setMsg(message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Registration failed.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}> {/* Left panel */}
        <div style={styles.brandingContent}>
          <div style={styles.logoContainer}>
            <span style={styles.heartIcon}>&#x2764;</span>
            <h1 style={styles.brandName}>Twingle</h1>
          </div>
          <p style={styles.slogan}>Welcome to our dating app</p>
        </div>
      </div>
      <div style={styles.rightPanel}>
        <div style={styles.contentWrapper}>
          <h2 style={styles.rightHeading}>Registration on Twingle</h2>
          <p style={styles.rightSubHeading}>Sign up that to find partner</p>
          <p style={styles.stepIndicator}>1 step (Your Information)</p>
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
            <div style={styles.formGroup}>
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={handleFullNameChange}
                onFocus={() => setFullNameFocused(true)}
                onBlur={() => setFullNameFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(fullNameFocused, fullNameError, fullName)}}
              />
              {fullNameError && <p style={styles.errorText}>{fullNameError}</p>}
            </div>
            <div style={styles.formGroup}>
              <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={handleAgeChange}
                onFocus={() => setAgeFocused(true)}
                onBlur={() => setAgeFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(ageFocused, ageError, age)}}
              />
              {ageError && <p style={styles.errorText}>{ageError}</p>}
            </div>
            <div style={styles.formGroup}>
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={handleCityChange}
                onFocus={() => setCityFocused(true)}
                onBlur={() => setCityFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(cityFocused, cityError, city)}}
              />
              {cityError && <p style={styles.errorText}>{cityError}</p>}
            </div>
            <div style={styles.formGroup}>
              <select
                style={{...styles.input, border: getInputBorder(false, false, gender), color: gender ? '#333333' : '#666666'}} 
                onChange={(e) => setGender(e.target.value)}
                required
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Couple">Couple</option>
                <option value="Prefer not to specify">Prefer not to specify</option>
              </select>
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
                style={{...styles.input, border: getInputBorder(passwordFocused, passwordErrors.length > 0, password)}}
              />
              <span
                style={styles.passwordToggleIcon}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '🔒'}
              </span>
              {passwordFocused && <PasswordStrengthIndicator strengthErrors={passwordErrors} />}
            </div>
            <div style={styles.formGroupPassword}>
              <input
                type={showRePassword ? "text" : "password"}
                placeholder="Re-Password"
                value={rePassword}
                onChange={handleRePasswordChange}
                onFocus={() => setRePasswordFocused(true)}
                onBlur={() => setRePasswordFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(rePasswordFocused, rePasswordError, rePassword)}}
              />
              <span
                style={styles.passwordToggleIcon}
                onClick={() => setShowRePassword(!showRePassword)}
              >
                {showRePassword ? '👁️' : '🔒'}
              </span>
              {rePasswordError && <p style={styles.errorText}>{rePasswordError}</p>}
            </div>
            <button type="submit" style={isFormValid() ? styles.activeButton : styles.button} disabled={!isFormValid()}>Continue</button>
          </form>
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

  '@media (max-width: 768px)': {
    container: {
      flexDirection: 'column',
    },
    leftPanel: {
      height: '200px',
      flex: 'none',
      padding: '10px',
    },
    rightPanel: {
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
    inactiveButton: {
      padding: '12px',
    },
    linkTextRight: {
      fontSize: '0.8em',
    },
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
  formGroupPassword: {
    marginBottom: '0',
    textAlign: 'left',
    position: 'relative',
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
  passwordToggleIcon: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    color: '#666',
    fontSize: '1.2em',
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
};

export default Register;
