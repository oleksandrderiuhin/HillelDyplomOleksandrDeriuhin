import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import axios from 'axios';
import { loadUser as loadUserFromService, loginUser as loginUserFromService, registerUser as registerUserFromService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

  
  const loadUser = useCallback(async (initialToken = token) => {
    setLoading(true);
    if (initialToken) {
      axios.defaults.headers.common['x-auth-token'] = initialToken;
      try {
        const res = await axios.get('/api/profile/me');
        setUser(res.data);
      } catch (err) {
        console.error('Error loading user:', err);
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['x-auth-token'];
        setToken(null);
        setUser(null);
      }
    }
    setLoading(false);
  }, [token, setUser, setToken, setLoading]);

 
  useEffect(() => {
    loadUser(token); 
  }, []); 

  const login = useCallback(async (email, password) => {
    return await loginUserFromService(email, password, setToken, setUser, setLoading, loadUser);
  }, [setToken, setUser, setLoading, loadUser]);

  const register = useCallback(async (fullName, email, password, age, location, gender) => {
    return await registerUserFromService(fullName, email, password, age, location, gender, setToken, setUser, setLoading, loadUser);
  }, [setToken, setUser, setLoading, loadUser]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['x-auth-token'];
  }, [setToken, setUser]);

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout, loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
