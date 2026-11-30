// services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Attach JWT token to every request automatically
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('bizx_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Global error handling: redirect to login on 401
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('bizx_token');
      localStorage.removeItem('bizx_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// ─── Typed API helpers ────────────────────────────────────────────────────────
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
};

export const leaveAPI = {
  getSummary: () => api.get('/leave/summary'),
  getBalance: () => api.get('/leave/balance'),
  apply: (payload) => api.post('/leave/apply', payload),
  getTeamLeave: () => api.get('/leave/team'),
};

export const employeeAPI = {
  search: (query) => api.get(`/employees/search?q=${encodeURIComponent(query)}`),
  getProfile: (id) => api.get(`/employees/${id}`),
};
