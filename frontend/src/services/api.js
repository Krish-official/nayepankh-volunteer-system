import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
};

// Volunteer APIs
export const volunteerAPI = {
  getAll: (params) => api.get('/volunteers', { params }),
  getOne: (id) => api.get(`/volunteers/${id}`),
  create: (data) => api.post('/volunteers', data),
  update: (id, data) => api.put(`/volunteers/${id}`, data),
  delete: (id) => api.delete(`/volunteers/${id}`),
};

// Event APIs
export const eventAPI = {
  getAll: (params) => api.get('/events', { params }),
  getOne: (id) => api.get(`/events/${id}`),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
  registerVolunteer: (eventId, volunteerId) => 
    api.post(`/events/${eventId}/register`, { volunteerId }),
};

// This is a test for github
// Report APIs
export const reportAPI = {
  getStats: () => api.get('/reports/stats'),
  getVolunteerGrowth: () => api.get('/reports/volunteer-growth'),
  getEventCategories: () => api.get('/reports/event-categories'),
  getTopVolunteers: () => api.get('/reports/top-volunteers'),
};

export default api;
