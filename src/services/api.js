import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const usersApi = {
  create: (payload) => api.post('/users', payload),
  getAll: () => api.get('/users'),
  update: (id, payload) => api.put(`/users/${id}`, payload),
};

export const moviesApi = {
  create: (payload) => api.post('/movies', payload),
  getAll: () => api.get('/movies'),
  update: (id, payload) => api.put(`/movies/${id}`, payload),
};

export const ratingsApi = {
  create: (payload) => api.post('/ratings', payload),
  getAll: () => api.get('/ratings'),
  update: (id, payload) => api.put(`/ratings/${id}`, payload),
};

export const reviewsApi = {
  create: (payload) => api.post('/reviews', payload),
  getAll: () => api.get('/reviews'),
  update: (id, payload) => api.put(`/reviews/${id}`, payload),
};

export const sentimentApi = {
  analyze: (text) => api.post('/sentiment', { text }),
};

export default api;
