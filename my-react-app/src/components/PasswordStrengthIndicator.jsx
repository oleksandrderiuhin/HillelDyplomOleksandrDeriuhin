import React from 'react';

const PasswordStrengthIndicator = ({ strengthErrors }) => {
  const allRequirements = [
    'Password must be at least 8 characters.',
    'Password cannot exceed 128 characters.',
    'At least one lowercase letter.',
    'At least one uppercase letter.',
    'At least one digit.',
    'At least one special character (!@#$%^&*).',
  ];

  return (
    <div style={styles.container}>
      <p style={styles.heading}>Password requirements:</p>
      <ul style={styles.list}>
        {allRequirements.map((requirement, index) => {
          const isMet = !strengthErrors.includes(requirement);
          return (
            <li key={index} style={isMet ? styles.listItem : styles.errorItem}>
              {requirement}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    marginTop: '10px',
    padding: '10px',
    backgroundColor: '#F8F8F8',
    borderRadius: '5px',
    border: '1px solid #DDDDDD',
    textAlign: 'left',
  },
  heading: {
    fontWeight: 'bold',
    marginBottom: '5px',
    color: '#333',
  },
  list: {
    listStyleType: 'none',
    padding: 0,
    margin: 0,
  },
  listItem: {
    color: 'green',
    marginBottom: '3px',
    fontSize: '0.9em',
  },
  errorItem: {
    color: 'red',
    marginBottom: '3px',
    fontSize: '0.9em',
  },
};

export default PasswordStrengthIndicator;
