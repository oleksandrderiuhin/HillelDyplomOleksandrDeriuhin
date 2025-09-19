import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { validatePassword } from '../utils/validation';
import PasswordStrengthIndicator from '../components/PasswordStrengthIndicator';


const ConfirmationModal = ({ isOpen, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modalContent}>
        <p style={modalStyles.message}>{message}</p>
        <div style={modalStyles.buttonContainer}>
          <button onClick={onConfirm} style={modalStyles.confirmButton}>Confirm</button>
          <button onClick={onCancel} style={modalStyles.cancelButton}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

const modalStyles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    textAlign: 'center',
    maxWidth: '400px',
    width: '90%',
  },
  message: {
    fontSize: '1.1em',
    marginBottom: '20px',
    color: '#333',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    gap: '10px',
  },
  confirmButton: {
    backgroundColor: '#DC3545',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1em',
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1em',
    fontWeight: 'bold',
  },
};

const Settings = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordChangeMsg, setPasswordChangeMsg] = useState('');
  const [passwordChangeError, setPasswordChangeError] = useState('');


  const [currentPasswordFocused, setCurrentPasswordFocused] = useState(false);
  const [newPasswordFocused, setNewPasswordFocused] = useState(false);
  const [confirmNewPasswordFocused, setConfirmNewPasswordFocused] = useState(false);
  const [newPasswordErrors, setNewPasswordErrors] = useState([]);
  const [confirmNewPasswordError, setConfirmNewPasswordError] = useState('');


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteAccountMsg, setDeleteAccountMsg] = useState('');

  const { logout, user } = useAuth();
  const navigate = useNavigate();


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


  const handleNewPasswordChange = (e) => {
    const value = e.target.value;
    setNewPassword(value);
    setNewPasswordErrors(validatePassword(value));
    if (confirmNewPassword) {
      setConfirmNewPasswordError(value !== confirmNewPassword ? 'Passwords do not match.' : '');
    }
    setPasswordChangeMsg('');
    setPasswordChangeError('');
  };

  const handleConfirmNewPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmNewPassword(value);
    setConfirmNewPasswordError(value !== newPassword ? 'Passwords do not match.' : '');
    setPasswordChangeMsg('');
    setPasswordChangeError('');
  };

  const isChangePasswordFormValid = () => {
    const newPasswordValid = validatePassword(newPassword).length === 0;
    const confirmPasswordValid = newPassword === confirmNewPassword && confirmNewPassword !== '';
    return currentPassword.trim() !== '' && newPasswordValid && confirmPasswordValid;
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();


    setNewPasswordErrors(validatePassword(newPassword));
    setConfirmNewPasswordError(newPassword !== confirmNewPassword ? 'Passwords do not match.' : '');

    if (!isChangePasswordFormValid()) {
      setPasswordChangeError('Please fill in all password fields correctly.');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': localStorage.getItem('token'),
        },
      };
      const res = await axios.put('/api/auth/password', { currentPassword, newPassword }, config);
      setPasswordChangeMsg(res.data.msg || 'Password updated successfully!');
      setPasswordChangeError('');

      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err) {
      setPasswordChangeError(err.response?.data?.msg || 'Failed to change password.');
      setPasswordChangeMsg('');
    }
  };


  const handleDeleteAccount = () => {
    setIsModalOpen(true);
  };

  const confirmDeleteAccount = async () => {
    setIsModalOpen(false);
    try {
      const config = {
        headers: {
          'x-auth-token': localStorage.getItem('token'),
        },
      };
      const res = await axios.delete('/api/auth/account', config);
      setDeleteAccountMsg(res.data.msg || 'Account deleted successfully.');
      logout(); 
      navigate('/login'); 
    } catch (err) {
      setDeleteAccountMsg(err.response?.data?.msg || 'Failed to delete account.');
    }
  };

  const cancelDeleteAccount = () => {
    setIsModalOpen(false);
  };


  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.container}>

      <div style={styles.header}>
        <Link to="/profile" style={styles.backButton}>&larr;</Link>
        <h2 style={styles.headerTitle}>⚙️ Settings</h2>
        <div style={styles.placeholderRight}></div>
      </div>


      <div style={styles.mainContent}>


        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>
            <span style={styles.sectionIcon}>&#128274;</span> Change Password
          </h2>
          <form onSubmit={handleChangePassword} style={styles.form}>
            <div style={styles.formGroup}>
              <input
                type="password"
                placeholder="Current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                onFocus={() => setCurrentPasswordFocused(true)}
                onBlur={() => setCurrentPasswordFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(currentPasswordFocused, currentPassword.trim() === '' && !currentPasswordFocused, currentPassword)}}
              />
            </div>
            <div style={styles.formGroupPassword}>
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={handleNewPasswordChange}
                onFocus={() => setNewPasswordFocused(true)}
                onBlur={() => setNewPasswordFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(newPasswordFocused, newPasswordErrors.length > 0, newPassword)}}
              />
              {newPasswordFocused && <PasswordStrengthIndicator strengthErrors={newPasswordErrors} />}
            </div>
            <div style={styles.formGroupPassword}>
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmNewPassword}
                onChange={handleConfirmNewPasswordChange}
                onFocus={() => setConfirmNewPasswordFocused(true)}
                onBlur={() => setConfirmNewPasswordFocused(false)}
                required
                style={{...styles.input, border: getInputBorder(confirmNewPasswordFocused, confirmNewPasswordError, confirmNewPassword)}}
              />
              {confirmNewPasswordError && <p style={styles.errorText}>{confirmNewPasswordError}</p>}
            </div>
            <button
              type="submit"
              style={isChangePasswordFormValid() ? styles.activeButton : styles.button}
              disabled={!isChangePasswordFormValid()}
            >
              Change Password
            </button>
            {passwordChangeMsg && <p style={styles.messageSuccess}>{passwordChangeMsg}</p>}
            {passwordChangeError && <p style={styles.messageError}>{passwordChangeError}</p>}
          </form>
        </div>


        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>
            <span style={styles.sectionIcon}>&#9888;</span> Change Information
          </h2>
          <button style={styles.infoButton} onClick={() => navigate('/edit-profile')}>Change Information</button>
        </div>


        <div style={styles.sectionContainer}>
          <h2 style={styles.sectionHeading}>
            <span style={styles.sectionIcon}>&#x1F512;</span> Account Actions
          </h2>
          <button style={styles.deleteButton} onClick={handleDeleteAccount}>Delete Profile</button>
          <button style={styles.logoutButton} onClick={handleLogout}>Log out</button>
        </div>

      </div>


      <div style={styles.bottomNavBar}>
        <Link to="/profile" style={styles.navProfilePhotoContainer}>
          {user?.photos && user.photos.length > 0 ? (
            <img src={`${import.meta.env.VITE_BACKEND_URL}${user.photos[0]}`} alt="Nav Profile" style={styles.navProfileImage} />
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


      <ConfirmationModal
        isOpen={isModalOpen}
        message="Are you sure you want to delete your account? This action cannot be undone."
        onConfirm={confirmDeleteAccount}
        onCancel={cancelDeleteAccount}
      />
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#FFFFFF',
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
    padding: '20px',
    maxWidth: '1920px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  sectionContainer: {
    backgroundColor: '#5FB7EA',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    color: 'white',
    width: '100%',
    maxWidth: '600px',
  },
  sectionHeading: {
    fontSize: '1.5em',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'bold',
  },
  sectionIcon: {
    fontSize: '1.2em',
    marginRight: '10px',
    color: '#FF69B4',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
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
    border: '1px solid #FFFFFF',
    borderRadius: '5px',
    fontSize: '1em',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    backgroundColor: '#FFFFFF',
    color: '#333333',
    paddingRight: '40px',
  },
  passwordToggleIcon: {
    position: 'absolute',
    right: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    color: 'white',
    fontSize: '1.2em',
  },
  errorText: {
    color: '#FFD700',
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
    marginTop: '10px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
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
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '10px',
    fontWeight: 'bold',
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
  infoButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#6A5ACD',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '10px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: '#503B9D',
      transform: 'scale(1.01)',
    },
    '&:active': {
      backgroundColor: '#3F2E77',
      transform: 'scale(0.99)',
    },
  },
  deleteButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#DC3545',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '10px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: '#C82333',
      transform: 'scale(1.01)',
    },
    '&:active': {
      backgroundColor: '#BD2130',
      transform: 'scale(0.99)',
    },
  },
  logoutButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#F0AD4E',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '1.1em',
    cursor: 'pointer',
    marginTop: '10px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s ease, transform 0.1s ease',
    '&:hover': {
      backgroundColor: '#EC971F',
      transform: 'scale(1.01)',
    },
    '&:active': {
      backgroundColor: '#CB790B',
      transform: 'scale(0.99)',
    },
  },
  messageSuccess: {
    color: '#D4EDDA',
    backgroundColor: '#28A745',
    padding: '10px',
    borderRadius: '5px',
    marginTop: '15px',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  messageError: {
    color: '#F8D7DA',
    backgroundColor: '#DC3545',
    padding: '10px',
    borderRadius: '5px',
    marginTop: '15px',
    textAlign: 'center',
    fontWeight: 'bold',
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

export default Settings;
