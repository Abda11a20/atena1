import { useState, useEffect, useCallback, useRef } from 'react';
import api from '../services/api';
import { getErrorMessage } from '../utils/errorUtils';
import axios from 'axios';

/**
 * Custom hook for making Axios requests with built-in loading, error, and cancellation support.
 * @param {Function} axiosFunc - Function that returns an axios promise (e.g. () => api.get('/products'))
 * @param {Array} dependencies - Dependency array for useEffect
 * @param {boolean} manual - If true, request is not fired automatically
 */
const useAxios = (axiosFunc, dependencies = [], manual = false) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(!manual);
    const [error, setError] = useState(null);
    const abortControllerRef = useRef(null);

    const execute = useCallback(async (params = {}) => {
        setLoading(true);
        setError(null);

        // Cancel previous request if it exists
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        abortControllerRef.current = new AbortController();

        try {
            // Simply call the axios function - it returns a promise
            // The axiosFunc is expected to be something like: () => api.get('/url')
            const response = await axiosFunc();
            setData(response.data);
            return response.data;
        } catch (err) {
            if (axios.isCancel(err)) {
                // Ignore cancel errors
                return;
            }
            const message = getErrorMessage(err);
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, [axiosFunc]);

    // Automatic execution
    useEffect(() => {
        if (!manual) {
            execute();
        }

        // Cleanup function
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [manual, execute, ...dependencies]);

    return { data, loading, error, execute, reset: () => { setData(null); setError(null); setLoading(false); } };
};

export default useAxios;
