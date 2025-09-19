import * as yup from 'yup';

export const registerSchema = yup.object().shape({
  fullName: yup.string()
    .min(3, 'Full name must be at least 3 characters')
    .max(50, 'Full name cannot exceed 50 characters')
    .required('Full name is required'),
  email: yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: yup.string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .matches(/[a-z]/, 'At least one lowercase letter')
    .matches(/[A-Z]/, 'At least one uppercase letter')
    .matches(/\d/, 'At least one digit')
    .matches(/[!@#$%^&*]/, 'At least one special character (!@#$%^&*)')
    .required('Password is required'),
  rePassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required'),
  age: yup.number()
    .min(18, 'You must be at least 18 years old')
    .max(100, 'Age cannot exceed 100')
    .required('Age is required')
    .typeError('Age must be a number'),
  location: yup.string()
    .min(2, 'City must be at least 2 characters')
    .max(50, 'City cannot exceed 50 characters')
    .required('City is required'),
  gender: yup.string()
    .oneOf(['Male', 'Female', 'Other'], 'Please select your gender')
    .required('Gender is required'),
});

export const loginSchema = yup.object().shape({
  email: yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: yup.string()
    .required('Password is required'),
});

export const forgotPasswordSchema = yup.object().shape({
  email: yup.string()
    .email('Invalid email address')
    .required('Email is required'),
});

export const resetPasswordSchema = yup.object().shape({
  newPassword: yup.string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .matches(/[a-z]/, 'At least one lowercase letter')
    .matches(/[A-Z]/, 'At least one uppercase letter')
    .matches(/\d/, 'At least one digit')
    .matches(/[!@#$%^&*]/, 'At least one special character (!@#$%^&*)')
    .required('New password is required'),
  confirmNewPassword: yup.string()
    .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm new password is required'),
});
