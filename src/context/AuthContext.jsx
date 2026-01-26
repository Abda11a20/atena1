import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkUserLoggedIn();
    }, []);

    const checkUserLoggedIn = async () => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const { data } = await api.get('/auth/profile');
                // Backend returns: { data: user } or { user: {...} }
                const userData = data.data || data.user || data;
                setUser(userData);
                return userData;
            } catch (error) {
                // Only log if it's not a 401/404 (expected when not logged in)
                if (error.response?.status !== 401 && error.response?.status !== 404) {
                    console.error("Profile fetch error:", error);
                }
                localStorage.removeItem('token');
                setUser(null);
            }
        }
        setLoading(false);
        return null;
    };

    const login = async (email, password) => {
        // Endpoint: {{proDev}}/auth/login
        const { data } = await api.post('/auth/login', { email, password });
        if (data.token) {
            localStorage.setItem('token', data.token);
            // Fetch user profile immediately or use data.user if provided
            // Assuming login response might have user info, if not, fetch profile
            let loggedInUser = data.user;
            if (loggedInUser) {
                setUser(loggedInUser);
            } else {
                loggedInUser = await checkUserLoggedIn();
            }
            return loggedInUser || true;
        }
        return false;
    };

    const signup = async (userData) => {
        // Endpoint: {{proDev}}/auth/signup
        // userData: { name, email, password, phone }
        const { data } = await api.post('/auth/signup', userData);
        return data;
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        // Optional: Redirect to login
    };

    const value = {
        user,
        loading,
        login,
        signup,
        logout,
        checkUserLoggedIn
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
