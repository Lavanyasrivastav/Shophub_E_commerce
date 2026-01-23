// frontend/src/context/AuthContext.jsx
import { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // Set token in api headers
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Get user data
        const { data } = await api.get('/auth/me');
        setUser(data);
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('token');
        delete api.defaults.headers.common['Authorization'];
      }
    }
    setLoading(false);
  };

  const register = async (name, email, password) => {
    try {
      const { data } = await api.post('/auth/register', {
        name,
        email,
        password
      });

      // Save token
      localStorage.setItem('token', data.token);
      
      // Set token in api headers
      api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      
      // Set user
      setUser(data);
      
      return data;
    } catch (error) {
      console.error('Registration error:', error.response?.data || error);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      console.log('Attempting login with:', { email, password: '***' });
      
      const { data } = await api.post('/auth/login', {
        email,
        password
      });

      console.log('Login response:', data);

      // Save token
      localStorage.setItem('token', data.token);
      
      // Set token in api headers
      api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
      
      // Set user
      setUser(data);
      
      console.log('Login successful, user set:', data);
      
      return data;
    } catch (error) {
      console.error('Login error:', error.response?.data || error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const updateUser = async (userData) => {
    try {
      const { data } = await api.put('/auth/profile', userData);
      setUser(data);
      return data;
    } catch (error) {
      console.error('Update user error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};