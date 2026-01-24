import axios from 'axios';

// Base URL - Atena Backend API
const API_URL = 'https://atena-beta.vercel.app';

// Retry configuration
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds between retries

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || API_URL,
    timeout: 15000, // 15 seconds strict timeout
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to add the token if it exists
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['token'] = token;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Unified Error Handling (No Retries)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Standardize error message for UI
        const errorMessage = error.response?.data?.message || 'Network Error';
        error.message = errorMessage;
        return Promise.reject(error);
    }
);

export default api;
