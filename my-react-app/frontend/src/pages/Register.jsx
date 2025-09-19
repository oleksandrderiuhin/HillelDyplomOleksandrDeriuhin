import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PasswordStrengthIndicator from '../components/PasswordStrengthIndicator';
import { registerSchema } from '../utils/validationSchemas';
import { Formik, useFormik } from 'formik';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [msg, setMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      rePassword: '',
      age: '',
      location: '',
      gender: 'Male',
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      setMsg('');
      const { success, message } = await register(
        values.fullName,
        values.email,
        values.password,
        values.age,
        values.location,
        values.gender
      );
      if (success) {
        setMsg(message || 'Registration successful! Please login.');
        navigate('/upload-photo');
      } else {
        setMsg(message || 'Registration failed. Please try again.');
      }
    },
  });

  const passwordStrengthErrors = [];
  if (formik.touched.password && formik.errors.password) {
    const passwordErrorMessages = [
      'Password must be at least 8 characters',
      'Password cannot exceed 128 characters',
      'At least one lowercase letter',
      'At least one uppercase letter',
      'At least one digit',
      'At least one special character (!@#$%^&*)',
    ];
    passwordErrorMessages.forEach(req => {
      if (formik.errors.password.includes(req)) {
        passwordStrengthErrors.push(req);
      }
    });
  }

  const getInputBorder = (isFocused, error, value) => {
    if (error) return '1px solid red';
    if (isFocused) return '1px solid #007BFF';
    if (value) return '1px solid green';
    return '1px solid #DDDDDD';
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
          <p style={styles.stepIndicator}>1 step (Account Details)</p>
          <form onSubmit={formik.handleSubmit}>
            <div style={styles.formGroup}>
              <label htmlFor="fullName" style={styles.label}>Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your full name"
                style={{...styles.input, border: getInputBorder(formik.touched.fullName && !formik.errors.fullName, formik.touched.fullName && formik.errors.fullName, formik.values.fullName)}}
              />
              {formik.touched.fullName && formik.errors.fullName && (
                <p style={styles.errorText}>{formik.errors.fullName}</p>
              )}
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your email"
                style={{...styles.input, border: getInputBorder(formik.touched.email && !formik.errors.email, formik.touched.email && formik.errors.email, formik.values.email)}}
              />
              {formik.touched.email && formik.errors.email && (
                <p style={styles.errorText}>{formik.errors.email}</p>
              )}
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="age" style={styles.label}>Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formik.values.age}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your age"
                style={{...styles.input, border: getInputBorder(formik.touched.age && !formik.errors.age, formik.touched.age && formik.errors.age, formik.values.age)}}
              />
              {formik.touched.age && formik.errors.age && (
                <p style={styles.errorText}>{formik.errors.age}</p>
              )}
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="location" style={styles.label}>City</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Enter your city"
                style={{...styles.input, border: getInputBorder(formik.touched.location && !formik.errors.location, formik.touched.location && formik.errors.location, formik.values.location)}}
              />
              {formik.touched.location && formik.errors.location && (
                <p style={styles.errorText}>{formik.errors.location}</p>
              )}
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="gender" style={styles.label}>Gender</label>
              <select
                id="gender"
                name="gender"
                value={formik.values.gender}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                style={{...styles.input, border: getInputBorder(formik.touched.gender && !formik.errors.gender, formik.touched.gender && formik.errors.gender, formik.values.gender), color: formik.values.gender ? '#333333' : '#666666'}} 
              >
                <option value="" disabled>Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {formik.touched.gender && formik.errors.gender && (
                <p style={styles.errorText}>{formik.errors.gender}</p>
              )}
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="password" style={styles.label}>Password</label>
              <div style={styles.passwordInputContainer}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your password"
                  style={{...styles.input, border: getInputBorder(formik.touched.password && !formik.errors.password, formik.touched.password && formik.errors.password, formik.values.password)}}
                />
                <span
                  style={styles.passwordToggleIcon}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </div>
              {formik.touched.password && formik.errors.password && passwordStrengthErrors.length === 0 && (
                <p style={styles.errorText}>{formik.errors.password}</p>
              )}
              {formik.touched.password && <PasswordStrengthIndicator strengthErrors={passwordStrengthErrors} />}
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="rePassword" style={styles.label}>Confirm Password</label>
              <div style={styles.passwordInputContainer}>
                <input
                  type={showRePassword ? "text" : "password"}
                  id="rePassword"
                  name="rePassword"
                  value={formik.values.rePassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Confirm your password"
                  style={{...styles.input, border: getInputBorder(formik.touched.rePassword && !formik.errors.rePassword, formik.touched.rePassword && formik.errors.rePassword, formik.values.rePassword)}}
                />
                <span
                  style={styles.passwordToggleIcon}
                  onClick={() => setShowRePassword(!showRePassword)}
                >
                  {showRePassword ? '🙈' : '👁️'}
                </span>
              </div>
              {formik.touched.rePassword && formik.errors.rePassword && (
                <p style={styles.errorText}>{formik.errors.rePassword}</p>
              )}
            </div>

            <button type="submit" style={formik.isValid && formik.dirty ? styles.activeButton : styles.inactiveButton} disabled={!(formik.isValid && formik.dirty)}>
              Register
            </button>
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
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '0.9em',
    color: '#333333',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #DDDDDD',
    borderRadius: '5px',
    fontSize: '1em',
    outline: 'none',
    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
    backgroundColor: '#F9F9F9',
    color: '#333333',
  },
  passwordInputContainer: {
    position: 'relative',
    width: '100%',
  },
  passwordToggleIcon: {
    position: 'absolute',
    right: '15px',
    top: '50%',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    fontSize: '1.2em',
    color: '#666',
  },
  errorText: {
    color: 'red',
    fontSize: '0.85em',
    marginTop: '5px',
    marginBottom: '0',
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
};

export default Register;
