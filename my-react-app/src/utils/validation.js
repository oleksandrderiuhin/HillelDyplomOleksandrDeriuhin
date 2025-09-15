export const validateEmail = (email) => {
  if (!email) return 'Email is required.';
  if (email.length > 254) return 'Email cannot exceed 254 characters.';


  const generalEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!generalEmailRegex.test(email)) return 'Invalid email format.';

  const [localPart, domainPart] = email.split('@');

  if (localPart.length === 0) return 'Email must have a username before @.';
  if (localPart.length > 64) return 'Email username cannot exceed 64 characters.';
  if (domainPart.length === 0) return 'Email must have a domain part after @.';
  if (domainPart.includes('..')) return 'Email domain cannot contain consecutive dots.';


  if (localPart.startsWith('.') || localPart.endsWith('.')) return 'Email username cannot start or end with a dot.';
  if (email.startsWith('@') || email.endsWith('@')) return 'Email cannot start or end with @.';


  if (/[а-яА-Я]/.test(email)) return 'Email cannot contain Cyrillic characters.';

  return '';
};

export const validateFullName = (fullName) => {
  if (!fullName) return 'Full Name is required.';
  const trimmedName = fullName.trim();
  if (trimmedName.length < 2) return 'Full Name must be at least 2 characters.';
  if (trimmedName.length > 100) return 'Full Name cannot exceed 100 characters.';


  const nameRegex = /^[A-Za-zА-Яа-яЁё\s'-]+$/;
  if (!nameRegex.test(fullName)) return 'Full Name contains invalid characters.';

  if (fullName.includes('  ')) return 'Full Name cannot contain double spaces.';

  return ''; // No error
};

export const validatePassword = (password) => {
  const errors = [];
  if (password.length < 8) errors.push('Password must be at least 8 characters.');
  if (password.length > 128) errors.push('Password cannot exceed 128 characters.');
  if (!/(?=.*[a-z])/.test(password)) errors.push('At least one lowercase letter.');
  if (!/(?=.*[A-Z])/.test(password)) errors.push('At least one uppercase letter.');
  if (!/(?=.*\d)/.test(password)) errors.push('At least one digit.');
  if (!/(?=.*[!@#$%^&*])/.test(password)) errors.push('At least one special character (!@#$%^&*).');

  return errors;
};

export const validateAge = (age) => {
  if (!age) return 'Age is required.';
  const ageNum = parseInt(age);
  if (isNaN(ageNum) || ageNum <= 0) return 'Invalid age.';
  if (ageNum < 18) return 'You must be at least 18 years old.';
  return '';
};

export const validateCity = (city) => {
  if (!city) return 'City is required.';
  const trimmedCity = city.trim();
  if (trimmedCity.length < 2) return 'City must be at least 2 characters.';
  if (trimmedCity.length > 50) return 'City cannot exceed 50 characters.';

  return '';
};
