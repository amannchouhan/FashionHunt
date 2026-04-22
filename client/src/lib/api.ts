import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('luxe_token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
};

export const customizeAPI = {
  saveDesign: (formData: FormData) => api.post('/customize', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getMyDesigns: () => api.get('/customize/my'),
};

export const subscriptionAPI = {
  getPlans: () => api.get('/subscriptions'),
  subscribe: (planId: string) => api.post('/subscriptions/subscribe', { planId }),
};

export const adminAPI = {
  getAnalytics: () => api.get('/admin/analytics'),
  getUsers: () => api.get('/admin/users'),
};

export default api;
