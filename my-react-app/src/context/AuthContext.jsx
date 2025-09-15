import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  axios.defaults.baseURL = 'http://localhost:5001';

  const loadUser = async () => {
    if (token) {
      axios.defaults.headers.common['x-auth-token'] = token;
      try {
        const res = await axios.get('/api/profile/me');
        setUser(res.data);
      } catch (err) {
        console.error('Error loading user:', err);
        setToken(null);
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadUser();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      return { success: true, message: res.data.msg || 'Logged in successfully' };
    } catch (err) {
      console.error('Login error:', err.response?.data?.msg || err.message);
      setToken(null);
      localStorage.removeItem('token');
      return { success: false, message: err.response?.data?.msg || 'Login failed. Please check your credentials.' };
    }
  };

  const register = async (fullName, email, password, age, location, gender) => {
    try {
      const res = await axios.post('/api/auth/register', { fullName, email, password, age, location, gender });
      if (res.data.token) {
        setToken(res.data.token);
        localStorage.setItem('token', res.data.token);
      }
      return { success: true, message: res.data.msg };
    } catch (err) {
      console.error('Registration error:', err.response?.data?.msg || err.message);
      setToken(null);
      localStorage.removeItem('token');
      return { success: false, message: err.response?.data?.msg || 'Registration failed.' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['x-auth-token'];
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout, loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
