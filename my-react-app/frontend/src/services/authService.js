import axios from 'axios';

export const loadUser = async (token, setUser, setLoading) => {
  if (token) {
    axios.defaults.headers.common['x-auth-token'] = token;
    try {
      const res = await axios.get('/api/profile/me');
      setUser(res.data);
    } catch (err) {
      console.error('Error loading user:', err);
    
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['x-auth-token'];
      setUser(null);
    }
  }
  setLoading(false);
};

export const loginUser = async (email, password, setToken, setUser, setLoading, loadUser) => {
  try {
    const res = await axios.post('/api/auth/login', { email, password });
    const newToken = res.data.token;
    setToken(newToken);
    localStorage.setItem('token', newToken);
    axios.defaults.headers.common['x-auth-token'] = newToken; 
    await loadUser(newToken, setUser, setLoading); 

    return { success: true, message: res.data.msg || 'Logged in successfully' };
  } catch (err) {
    console.error('Login error:', err.response?.data?.msg || err.message);
    setToken(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['x-auth-token'];
    setUser(null);
    setLoading(false);
    return { success: false, message: err.response?.data?.msg || 'Login failed. Please check your credentials.' };
  }
};

export const registerUser = async (fullName, email, password, age, location, gender, setToken, setUser, setLoading, loadUser) => {
  try {
    const res = await axios.post('/api/auth/register', { fullName, email, password, age, location, gender });
    if (res.data.token) {
      const newToken = res.data.token;
      setToken(newToken);
      localStorage.setItem('token', newToken);
      axios.defaults.headers.common['x-auth-token'] = newToken; 
      await loadUser(newToken, setUser, setLoading); 
    }
    return { success: true, message: res.data.msg };
  } catch (err) {
    console.error('Registration error:', err.response?.data?.msg || err.message);
    setToken(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['x-auth-token'];
    setUser(null);
    setLoading(false);
    return { success: false, message: err.response?.data?.msg || 'Registration failed.' };
  }
};
