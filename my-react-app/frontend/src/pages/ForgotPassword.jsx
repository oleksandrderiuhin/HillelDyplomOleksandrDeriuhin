import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Formik, useFormik } from 'formik';
import { forgotPasswordSchema } from '../utils/validationSchemas';

const ForgotPassword = () => {
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: forgotPasswordSchema,
    onSubmit: async (values) => {
      setMsg('');
      setError('');
      try {
        const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/forgot-password`, { email: values.email });
        setMsg(res.data.msg);
      } catch (err) {
        setError(err.response?.data?.msg || 'Error sending password reset email');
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
        <h2 style={styles.rightHeading}>Forgot Password</h2>
        <p style={styles.rightSubHeading}>Enter your email to reset your password</p>
          <form onSubmit={formik.handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email address"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                style={{...styles.input, border: getInputBorder(formik.touched.email && !formik.errors.email, formik.touched.email && formik.errors.email, formik.values.email)}}
              />
              {formik.touched.email && formik.errors.email && (
                <p style={styles.errorText}>{formik.errors.email}</p>
              )}
            </div>
            <button type="submit" style={formik.isValid && formik.dirty ? styles.activeButton : styles.inactiveButton} disabled={!(formik.isValid && formik.dirty)}>
              Request Reset Link
            </button>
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
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    fontWeight: 'bold',
    '&:hover': {
      transform: 'scale(1.01)',
    },
    '&:active': {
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
    marginBottom: '0',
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
