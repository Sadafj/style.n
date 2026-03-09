import axios from 'axios';

const api = axios.create({
  // In dev Vite proxies /api to the backend; in production set VITE_API_URL to your server
  baseURL: import.meta.env.VITE_API_URL || '',
  withCredentials: true,
});

let onUnauthorized = null;

export const setOnUnauthorized = (fn) => {
  onUnauthorized = fn;
};

// Add a request interceptor for tokens
api.interceptors.request.use((config) => {
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) config.headers = { ...(config.headers || {}), Authorization: `Bearer ${token}` };
  } catch (err) {
    // ignore (server side or localStorage inaccessible)
  }
  return config;
}, (error) => Promise.reject(error));

// Add a response interceptor to handle 401
api.interceptors.response.use((response) => response, (error) => {
  if (error?.response?.status === 401) {
    if (typeof onUnauthorized === 'function') onUnauthorized(error);
    else if (typeof window !== 'undefined') window.location.href = '/login';
  }
  return Promise.reject(error);
});

export const getCategories = () => api.get('/api/categories').then(res => res.data);
export const getProducts = (params = {}) => api.get('/api/products', { params }).then(res => res.data);
export const getProduct = (id) => api.get(`/api/products/${id}`).then(res => res.data);

export default api;
