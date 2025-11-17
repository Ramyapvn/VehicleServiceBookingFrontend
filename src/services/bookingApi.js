import axios from 'axios';

const bookingApi = axios.create({
  baseURL: 'http://localhost:5258/api', 
});

bookingApi.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default bookingApi;