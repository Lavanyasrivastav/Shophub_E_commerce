// frontend/src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://shophub-e-commerce-lfqo.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

/* =======================
   REQUEST INTERCEPTOR
======================= */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* =======================
   RESPONSE INTERCEPTOR
======================= */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      // Only redirect if not already on login page to prevent redirect loops
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

/* =======================
   RECOMMENDATION API
======================= */
export const getRecommendations = async () => {
  const { data } = await api.get('/users/recommendations');
  return data;
};

export default api;
