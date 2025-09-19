import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MAX_FILE_SIZE } from '../constants';

const UploadPhoto = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [msg, setMsg] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const { token, user, loadUser } = useAuth();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        setMsg('Photo size exceeds 6 MB. Please choose a smaller photo.');
        setSelectedFile(null);
        setPreview(null);
        setUploadSuccess(false);
        return;
      }
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setMsg('');
      setUploadSuccess(false);
    } else {
      setSelectedFile(null);
      setPreview(null);
      setMsg('');
      setUploadSuccess(false);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMsg('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('profilePhoto', selectedFile);

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
          'x-auth-token': token,
        },
      };
      const res = await axios.post('/api/profile/upload-photo', formData, config);
      setMsg(res.data.msg || 'Photo uploaded successfully!');
      setUploadSuccess(true);

      loadUser();

      navigate('/goal-selection');
    } catch (err) {
      console.error('Upload error:', err.response?.data?.msg || err.message);
      setMsg(err.response?.data?.msg || 'Photo upload failed.');
      setUploadSuccess(false);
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
          <p style={styles.stepIndicator}>2 step (Public Photo)</p>

          <div style={styles.uploadArea}>
            {preview ? (
              <img src={preview} alt="Profile Preview" style={styles.imagePreview} />
            ) : (
              <div style={styles.uploadIconContainer}>
                <label htmlFor="file-upload" style={styles.uploadLabel}>
                  <span style={styles.uploadIcon}>&#8673;</span>
                  <span style={styles.uploadText}>Upload Profile Photo</span>
                </label>
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                />
              </div>
            )}
          </div>

          {selectedFile && !uploadSuccess && (
            <button onClick={handleUpload} style={styles.button}>Upload Photo</button>
          )}

          {uploadSuccess && (
            <button onClick={() => navigate('/')} style={styles.activeButton}>Continue</button>
          )}

          {!selectedFile && !uploadSuccess && (
            <button style={styles.inactiveButton} disabled>Upload Photo</button>
          )}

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
  uploadArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px dashed #DDDDDD',
    borderRadius: '10px',
    padding: '30px',
    cursor: 'pointer',
    minHeight: '150px',
    marginBottom: '20px',
    transition: 'border-color 0.3s ease',
  },
  uploadIconContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  uploadLabel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
  },
  uploadIcon: {
    fontSize: '3em',
    color: '#007BFF',
    marginBottom: '10px',
  },
  uploadText: {
    fontSize: '1.1em',
    color: '#333333',
    fontWeight: 'bold',
  },
  imagePreview: {
    maxWidth: '100%',
    maxHeight: '200px',
    borderRadius: '8px',
    objectFit: 'cover',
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

export default UploadPhoto;
