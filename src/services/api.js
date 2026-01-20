import axios from 'axios';

// Base URL from the user request
const API_URL = 'https://atena-beta.vercel.app/';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to add the token if it exists
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['token'] = token; // The user used 'token' header in cURLs, not 'Authorization: Bearer ...'
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
