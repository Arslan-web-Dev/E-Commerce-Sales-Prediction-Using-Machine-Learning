import axios from 'axios';

// API Configuration - Update this URL when deploying
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API endpoints
export const predictSales = async (data) => {
  try {
    const response = await api.post('/predict', data);
    return response.data;
  } catch (error) {
    console.error('Prediction error:', error);
    throw error;
  }
};
export const scrapeProductUrl = async (url) => {
  try {
    const response = await api.post('/scrape-url', { url });
    return response.data;
  } catch (error) {
    console.error('Scraping error:', error);
    throw error;
  }
};

export const getSalesData = async (params = {}) => {
  try {
    const response = await api.get('/sales', { params });
    return response.data;
  } catch (error) {
    console.error('Sales data error:', error);
    throw error;
  }
};

export const getAnalytics = async () => {
  try {
    const response = await api.get('/analytics');
    return response.data;
  } catch (error) {
    console.error('Analytics error:', error);
    throw error;
  }
};

export const addSalesData = async (data) => {
  try {
    const response = await api.post('/add-data', data);
    return response.data;
  } catch (error) {
    console.error('Add data error:', error);
    throw error;
  }
};

export const getTopProducts = async () => {
  try {
    const response = await api.get('/top-products');
    return response.data;
  } catch (error) {
    console.error('Top products error:', error);
    throw error;
  }
};

export const getModelInfo = async () => {
  try {
    const response = await api.get('/model-info');
    return response.data;
  } catch (error) {
    console.error('Model info error:', error);
    throw error;
  }
};

export default api;
