import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../../services/api';
import useDebounce from '../../hooks/useDebounce';
import axios from 'axios';

// Search Icon
const SearchIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const SearchInput = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [allProducts, setAllProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const wrapperRef = useRef(null);
    const inputRef = useRef(null);

    // Debounce search term to prevent API spam
    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    // Fetch products when debounced search term changes
    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            if (!debouncedSearchTerm.trim()) {
                setFilteredProducts([]);
                return;
            }

            setIsLoading(true);
            setError(null);

            try {
                // Fetch products that start with the query (or contains, depending on backend)
                // Using 'search' param if backend supports it, otherwise fetching all and filtering
                const response = await api.get('/products/', {
                    params: { search: debouncedSearchTerm },
                    signal: controller.signal
                });

                const data = response.data?.data || response.data?.products || response.data || [];
                const products = Array.isArray(data) ? data : [];

                // Client side filtering as fallback if backend ignores search param
                // Filter: Name starts with query (case insensitive)
                const filtered = products.filter(product =>
                    product.name.toLowerCase().startsWith(debouncedSearchTerm.toLowerCase())
                );

                setFilteredProducts(filtered);
                setShowSuggestions(true);
            } catch (err) {
                if (!axios.isCancel(err)) {
                    console.error("Search error", err);
                    setError("Failed to load results");
                    setFilteredProducts([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        if (debouncedSearchTerm) {
            fetchProducts();
        } else {
            setFilteredProducts([]);
            setShowSuggestions(false);
        }

        return () => {
            controller.abort();
        };
    }, [debouncedSearchTerm]);


    // Close suggestions when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [wrapperRef]);


    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            setShowSuggestions(false);
            navigate(`/?search=${encodeURIComponent(searchTerm.trim())}`);
            // Optional: Blur input on mobile
            if (inputRef.current) inputRef.current.blur();
        }
    };

    const handleSuggestionClick = (productId) => {
        navigate(`/product/${productId}`);
        setShowSuggestions(false);
        setSearchTerm('');
    };

    const isRtl = i18n.dir() === 'rtl';

    return (
        <div className="search-wrapper" ref={wrapperRef} style={{ width: '100%', maxWidth: '600px', position: 'relative' }}>
            <form onSubmit={handleSearch} style={{ width: '100%', position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder={t('search_placeholder')}
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        if (!e.target.value.trim()) {
                            setShowSuggestions(false);
                        }
                    }}
                    onFocus={() => {
                        if (searchTerm.trim() && filteredProducts.length > 0) {
                            setShowSuggestions(true);
                        }
                    }}
                    style={{
                        width: '100%',
                        padding: '0.8rem 1.2rem',
                        paddingRight: isRtl ? '1.2rem' : '3rem',
                        paddingLeft: isRtl ? '3rem' : '1.2rem',
                        borderRadius: '50px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--surface-color)',
                        color: 'var(--text-primary)',
                        fontSize: '0.95rem',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                        outline: 'none'
                    }}
                />
                <button
                    type="submit"
                    style={{
                        position: 'absolute',
                        right: isRtl ? 'auto' : '10px',
                        left: isRtl ? '10px' : 'auto',
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary-color)',
                        cursor: 'pointer',
                        padding: '5px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s'
                    }}
                    aria-label="Search"
                >
                    {isLoading ? (
                        <div className="loading-spinner" style={{ width: '18px', height: '18px', border: '2px solid var(--primary-color)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }}></div>
                    ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    )}
                </button>
            </form>

            {/* Suggestions Dropdown */}
            {showSuggestions && (searchTerm.trim().length > 0) && (
                <div className="suggestions-dropdown glass" style={{
                    position: 'absolute',
                    top: '120%',
                    left: 0,
                    right: 0,
                    background: 'var(--surface-color)',
                    borderRadius: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    zIndex: 1000,
                    maxHeight: '400px',
                    overflowY: 'auto',
                    border: '1px solid var(--border-color)',
                    padding: '0.5rem 0'
                }}>
                    {error && (
                        <div style={{ padding: '1rem', textAlign: 'center', color: 'red' }}>
                            {t('networkErrorDesc') || 'Failed to load results'}
                        </div>
                    )}

                    {!isLoading && !error && filteredProducts.length === 0 ? (
                        <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            {t('noResults')} "{searchTerm}"
                        </div>
                    ) : (
                        filteredProducts.map(product => (
                            <div
                                key={product._id}
                                onClick={() => handleSuggestionClick(product._id)}
                                style={{
                                    padding: '0.8rem 1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s',
                                    borderBottom: '1px solid var(--border-color-light)'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--background-color)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                                <img
                                    src={product.mainImage?.secure_url || product.mainImage || '/placeholder.jpg'}
                                    alt={product.name}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '8px',
                                        objectFit: 'cover'
                                    }}
                                />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{
                                        margin: 0,
                                        fontSize: '0.9rem',
                                        color: 'var(--text-primary)',
                                        fontWeight: 500
                                    }}>
                                        {product.name}
                                    </h4>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        marginTop: '0.2rem'
                                    }}>
                                        <span style={{
                                            fontSize: '0.8rem',
                                            color: 'var(--primary-color)',
                                            fontWeight: 600
                                        }}>
                                            {product.finalPrice} {t('currency')}
                                        </span>
                                        {product.discount > 0 && (
                                            <span style={{
                                                fontSize: '0.75rem',
                                                color: 'var(--text-secondary)',
                                                textDecoration: 'line-through'
                                            }}>
                                                {product.price} {t('currency')}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchInput;
