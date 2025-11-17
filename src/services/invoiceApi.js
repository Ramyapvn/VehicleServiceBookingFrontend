import axios from 'axios';

const INVOICE_API_BASE_URL = "http://localhost:5024/api";

const invoiceApi = axios.create({ baseURL: INVOICE_API_BASE_URL });

invoiceApi.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default invoiceApi;