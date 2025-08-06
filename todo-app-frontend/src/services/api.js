import axios from 'axios';

const API_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (err) => Promise.reject(err));

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('token'); 
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const registerUser = (payload) => api.post('/register', payload);
export const loginUser = (payload) => api.post('/login', payload);

export const getTasks = () => api.get('/tasks');
export const createTask = (payload) => api.post('/tasks', payload).then(res => res.data);;
export const updateTask = (id, payload) => api.put(`/tasks/${id}`, payload);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export default api;

