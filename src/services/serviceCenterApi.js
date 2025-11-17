import axios from 'axios';

const SERVICE_CENTER_API_BASE_URL = "http://localhost:5249/api"; 

const serviceCenterApi = axios.create({
  baseURL: SERVICE_CENTER_API_BASE_URL,
});

serviceCenterApi.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default serviceCenterApi;