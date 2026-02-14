import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('edushare_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('edushare_token');
      localStorage.removeItem('edushare_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
};

// Resources API
export const resourcesAPI = {
  search: (params) => api.get('/resources', { params }),
  getById: (id) => api.get(`/resources/${id}`),
  upload: (formData) => api.post('/resources', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  download: (id) => api.get(`/resources/${id}/download`, {
    responseType: 'blob',
  }),
  update: (id, data) => api.put(`/resources/${id}`, data),
  delete: (id) => api.delete(`/resources/${id}`),
  addReview: (id, review) => api.post(`/resources/${id}/reviews`, review),
};

// Users API
export const usersAPI = {
  getUploads: (userId) => api.get(`/users/${userId}/uploads`),
  getFavorites: (userId) => api.get(`/users/${userId}/favorites`),
  updateProfile: (userId, data) => api.put(`/users/${userId}`, data),
};

// Stats API
export const statsAPI = {
  getGlobalStats: () => api.get('/stats/global'),
  getUserStats: (userId) => api.get(`/stats/users/${userId}`),
};

export default api;