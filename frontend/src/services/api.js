import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add token to requests if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('portfolio_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const getPortfolioData = async () => {
  try {
    const response = await api.get('/portfolio');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    throw error;
  }
};

export const updatePortfolio = async (data) => {
  try {
    const response = await api.put('/portfolio', data);
    return response.data.data;
  } catch (error) {
    console.error('Error updating portfolio:', error);
    throw error;
  }
};

export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    if (response.data.success) {
      localStorage.setItem('portfolio_token', response.data.token);
    }
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    if (response.data.success) {
      localStorage.setItem('portfolio_token', response.data.token);
    }
    return response.data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

export const verifyToken = async () => {
  try {
    const response = await api.get('/auth/verify');
    return response.data;
  } catch (error) {
    console.error('Token verification error:', error);
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('portfolio_token');
  window.location.href = '/login';
};

export const checkAuth = () => {
  return localStorage.getItem('portfolio_token') !== null;
};

export const getAdminStats = async () => {
  try {
    const response = await api.get('/admin/stats');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    throw error;
  }
};

export default api;