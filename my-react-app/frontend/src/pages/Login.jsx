import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Formik, useFormik } from 'formik';
import { loginSchema } from '../utils/validationSchemas';

const Login = () => {
  const [msg, setMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setMsg('');
      const { success, message } = await login(values.email, values.password);
      if (success) {
        setMsg(message);
        navigate('/profile');
      } else {
        setMsg(message || 'Login failed. Please check your credentials.');
      }
    },
  });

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
          <h2 style={styles.rightHeading}>Login</h2>
          <p style={styles.rightSubHeading}>Find your perfect match today!</p>
          {msg && <p style={styles.message}>{msg}</p>}
          <form onSubmit={formik.handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                style={{...styles.input, border: getInputBorder(formik.touched.email && !formik.errors.email, formik.touched.email && formik.errors.email, formik.values.email)}}
              />
              {formik.touched.email && formik.errors.email && (
                <p style={styles.errorText}>{formik.errors.email}</p>
              )}
            </div>
            <div style={styles.formGroup}>
              <label htmlFor="password" style={styles.label}>Password</label>
              <div style={styles.passwordInputContainer}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  style={{...styles.input, border: getInputBorder(formik.touched.password && !formik.errors.password, formik.touched.password && formik.errors.password, formik.values.password)}}
                />
                <span
                  style={styles.passwordToggleIcon}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </span>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p style={styles.errorText}>{formik.errors.password}</p>
              )}
            </div>
            <button type="submit" style={formik.isValid && formik.dirty ? styles.activeButton : styles.inactiveButton} disabled={!(formik.isValid && formik.dirty)}>
              Login
            </button>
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

export default Login;
