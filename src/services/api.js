import axios from 'axios';

// Base URL - Atena Backend API
const API_URL = 'https://atena-beta.vercel.app/';

// Retry configuration
const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds between retries

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || API_URL,
    timeout: 30000, // 30 seconds timeout for slow backend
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
        // Initialize retry count
        config.__retryCount = config.__retryCount || 0;
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor with retry logic for 5xx errors
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const config = error.config;

        // Don't retry if no config, or if we've exhausted retries
        if (!config || config.__retryCount >= MAX_RETRIES) {
            return Promise.reject(error);
        }

        // Only retry on 5xx server errors or network errors
        const shouldRetry =
            !error.response || // Network error
            (error.response.status >= 500 && error.response.status < 600); // Server error

        if (shouldRetry) {
            config.__retryCount += 1;
            console.log(`Retrying request (${config.__retryCount}/${MAX_RETRIES}): ${config.url}`);

            // Wait before retrying
            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY * config.__retryCount));

            return api(config);
        }

        return Promise.reject(error);
    }
);

export default api;
