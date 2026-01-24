import { useState, useEffect, useCallback, useMemo } from 'react';
import api from '../services/api';
import useAxios from './useAxios';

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

    // NOTE: The previous `Home.jsx` was fetching ALL products and filtering on client side.
    // The user requirement says "Implement pagination on the frontend" but also "Prevent fetching unnecessary data".
    // If backend supports pagination (query params), we should use it.
    // Looking at api.js, there is no evidence of paginated endpoints used in `Home.jsx` (it was `api.get('/products/')`).
    // However, `CategoryProducts` might use it. 
    // If backend DOES NOT support pagination, we must fetch all and slice client-side.
    // BUT, `useAxios` (and this hook) should ideally prepare for server-side pagination if possible.
    // I will implement a mixed approach: assume endpoint MIGHT accept params, but if not, we handle client slicing if needed.
    // Actually, `Home.jsx` fetched `productsRes.data.products` or similar.

    // Let's wrapping the API call.
    const fetchToExecute = useCallback(async (currentFilters) => {
        // Construct query string if backend supports it
        // Assuming backend MIGHT support ?search=...&page=...
        // If not, we fetch all and filter in memory (less ideal but safer for now if API is unknown).
        // The user prompt: "Implement pagination on the frontend." implies backend might NOT have it.
        // However, "Prevent fetching unnecessary data" implies backend SHOULD have it.
        // I'll assume we try to send params, but if we get a full list, we client-paginate.

        const params = {};
        if (currentFilters?.page) params.page = currentFilters.page;
        if (currentFilters?.limit) params.limit = currentFilters.limit; // Backend might use 'size'
        if (currentFilters?.search) params.search = currentFilters.search;
        if (currentFilters?.category) params.category = currentFilters.category;

        // ADJUSTMENT: Home.jsx used to fetch ALL `/products/`.
        // I will try to pass search/page params. If backend ignores them, it returns all.
        // We will store everything in `allProducts` (if needed) or just trust the response.

        return api.get('/products/', { params });
    }, []);

    // Create a stable callback for useAxios
    // Optimization: Only re-fetch when search or category changes. 
    // Changing 'page' or 'limit' should NOT trigger a new network request.
    const axiosFunc = useCallback(() => fetchToExecute(filters), [
        fetchToExecute,
        filters.search,
        filters.category
        // filters.page and filters.limit are EXCLUDED to prevent refetching
    ]);

    const { data: responseData, loading, error, execute } = useAxios(
        axiosFunc,
        [axiosFunc] // Re-run when filters change
    );

    // If we want to debounce the search specifically, the Component should handle the debounce of the filter state update.
    // This hook just reacts to filter changes.

    // Calculate derived state
    const products = useMemo(() => {
        if (!responseData) return [];
        // Handle different response structures
        const raw = responseData.data || responseData.products || responseData || [];
        const allItems = Array.isArray(raw) ? raw : [];

        // Check if backend already paginated (SAFEGUARD)
        if (responseData.pagination) {
            return allItems;
        }

        // Client-side pagination implementation
        const startIndex = (filters.page - 1) * filters.limit;
        const endIndex = startIndex + filters.limit;
        return allItems.slice(startIndex, endIndex);
    }, [responseData, filters.page, filters.limit]);

    // Pagination Metadata
    const pagination = useMemo(() => {
        // If backend provides metadata
        if (responseData && responseData.pagination) {
            return responseData.pagination;
        }

        // Client-side pagination metadata
        const raw = responseData?.data || responseData?.products || responseData || [];
        const totalItems = Array.isArray(raw) ? raw.length : 0;

        return {
            currentPage: filters.page,
            totalPages: Math.ceil(totalItems / filters.limit) || 1,
            totalItems: totalItems,
            hasNextPage: filters.page * filters.limit < totalItems,
            hasPrevPage: filters.page > 1
        };
    }, [responseData, filters.page, filters.limit]);

    return {
        products,
        loading,
        error,
        filters,
        setFilters,
        pagination,
        refresh: execute
    };
};

export default useProducts;
