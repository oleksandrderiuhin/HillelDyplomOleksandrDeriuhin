import React, { useState } from 'react';

const FilterModal = ({ isOpen, onClose, onApplyFilters, initialFilters }) => {
  const [filters, setFilters] = useState(initialFilters);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modalContent}>
        <h2 style={modalStyles.heading}>Filter Profiles</h2>
        <div style={modalStyles.filterGroup}>
          <label style={modalStyles.label}>City:</label>
          <input
            type="text"
            name="city"
            value={filters.city || ''}
            onChange={handleChange}
            style={modalStyles.input}
          />
        </div>
        <div style={modalStyles.filterGroup}>
          <label style={modalStyles.label}>Age Range:</label>
          <input
            type="number"
            name="minAge"
            placeholder="Min Age"
            value={filters.minAge || ''}
            onChange={handleChange}
            style={modalStyles.inputHalf}
          />
          <span style={{ margin: '0 10px' }}>-</span>
          <input
            type="number"
            name="maxAge"
            placeholder="Max Age"
            value={filters.maxAge || ''}
            onChange={handleChange}
            style={modalStyles.inputHalf}
          />
        </div>

        <div style={modalStyles.filterGroup}>
          <label style={modalStyles.label}>Interests (Premium):</label>
          <input
            type="text"
            name="interests"
            placeholder="e.g., hiking, reading"
            value={filters.interests || ''}
            onChange={handleChange}
            style={modalStyles.input}
            disabled
          />
        </div>

        <div style={modalStyles.filterGroup}>
          <label style={modalStyles.label}>Purpose of Meeting (Premium):</label>
          <select
            name="goal"
            value={filters.goal || ''}
            onChange={handleChange}
            style={modalStyles.input}
            disabled
          >
            <option value="">Select Purpose</option>
            <option value="friendship">Friendship</option>
            <option value="dating">Dating</option>
            <option value="long-term">Long-term Relationship</option>
            <option value="casual">Casual</option>
          </select>
        </div>

        <div style={modalStyles.filterGroup}>
          <label style={modalStyles.label}>Gender:</label>
          <select
            name="gender"
            value={filters.gender || ''}
            onChange={handleChange}
            style={modalStyles.input}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Paid Filters Placeholder */}
        <p style={modalStyles.paidFeatureText}>Unlock more filters with Premium!</p>

        <div style={modalStyles.buttonContainer}>
          <button onClick={handleApply} style={modalStyles.applyButton}>Apply Filters</button>
          <button onClick={onClose} style={modalStyles.cancelButton}>Cancel</button>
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
    maxWidth: '500px',
    width: '90%',
  },
  heading: {
    fontSize: '1.8em',
    marginBottom: '20px',
    color: '#333',
  },
  filterGroup: {
    marginBottom: '15px',
    textAlign: 'left',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #DDD',
    fontSize: '1em',
  },
  inputHalf: {
    width: 'calc(50% - 25px)',
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #DDD',
    fontSize: '1em',
    display: 'inline-block',
  },
  buttonContainer: {
    marginTop: '20px',
    display: 'flex',
    justifyContent: 'space-around',
    gap: '10px',
  },
  applyButton: {
    backgroundColor: '#FF69B4',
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
  paidFeatureText: {
    color: '#888',
    marginTop: '20px',
    fontStyle: 'italic',
  },
};

export default FilterModal;
