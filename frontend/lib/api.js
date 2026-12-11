import axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
export const api = axios.create({ baseURL, withCredentials: true, timeout: 20000, headers: { 'Content-Type': 'application/json' } });

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || (error.code === 'ECONNABORTED' ? 'The server took too long to respond.' : 'Unable to connect to RicozContract API. Check that the backend is running.');
    error.userMessage = message;
    return Promise.reject(error);
  }
);
