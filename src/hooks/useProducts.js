import { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import api from '../services/api';

/**
 * Custom hook for managing product data.
 * @param {Object} initialFilters - Initial filters for products.
 */
const useProducts = (initialFilters = {}) => {
    // Merge default params with initialFilters
    const [filters, setFilters] = useState({
        page: 1,
        limit: 10,
        search: '',
        category: '',
        ...initialFilters
    });

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({});

    // Main Fetch Function with AbortController
    const fetchProducts = useCallback(async (currentFilters, signal) => {
        setLoading(true);
        setError(null);

        try {
            const params = {};
            if (currentFilters?.page) params.page = currentFilters.page;
            if (currentFilters?.limit) params.limit = currentFilters.limit;
            if (currentFilters?.search) params.search = currentFilters.search;
            if (currentFilters?.category) params.category = currentFilters.category;

            // Pass the signal to axios
            const response = await api.get('/products/', { params, signal });

            const raw = response.data?.data || response.data?.products || response.data || [];
            const allItems = Array.isArray(raw) ? raw : [];

            // Backend pagination support check
            if (response.data?.pagination) {
                setData(allItems);
                setPagination(response.data.pagination);
            } else {
                // Client-side pagination fallback
                const startIndex = (currentFilters.page - 1) * currentFilters.limit;
                const endIndex = startIndex + currentFilters.limit;
                setData(allItems.slice(startIndex, endIndex));

                setPagination({
                    currentPage: currentFilters.page,
                    totalPages: Math.ceil(allItems.length / currentFilters.limit) || 1,
                    totalItems: allItems.length,
                    hasNextPage: currentFilters.page * currentFilters.limit < allItems.length,
                    hasPrevPage: currentFilters.page > 1
                });
            }
        } catch (err) {
            // Ignore abort errors
            if (err.name !== 'CanceledError' && !axios.isCancel(err)) {
                console.error("Fetch error:", err);
                setError(err.message || "Failed to load products");
            }
        } finally {
            setLoading(false);
        }
    }, []);

    // Effect to trigger fetch when filters change
    useEffect(() => {
        const controller = new AbortController();

        fetchProducts(filters, controller.signal);

        return () => {
            controller.abort();
        };
    }, [filters, fetchProducts]); // Stable dependencies

    return {
        products: data,
        loading,
        error,
        filters,
        setFilters,
        pagination,
        refresh: () => fetchProducts(filters) // Manual retry
    };
};

export default useProducts;
