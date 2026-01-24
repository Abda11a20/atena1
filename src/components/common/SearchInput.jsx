import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useTranslation } from 'react-i18next';

// Search Icon
const SearchIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const SearchInput = () => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { t } = useTranslation();
    const wrapperRef = useRef(null);

    // Fetch all products on mount for local search
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products/');
                setAllProducts(data.data || data.products || data || []);
            } catch (error) {
                console.error("Failed to fetch products", error);
            }
        };
        fetchProducts();
    }, []);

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

    // Local search with debounce
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (query.trim().length > 0) {
                const filtered = allProducts.filter(p =>
                    p.name?.toLowerCase().startsWith(query.toLowerCase())
                );
                setSuggestions(filtered.slice(0, 6));
                setShowSuggestions(true);
            } else {
                setSuggestions([]);
                setShowSuggestions(false);
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [query, allProducts]);

    const getProductImage = (product) => {
        if (product.Images && product.Images.length > 0 && product.Images[0].secure_url) {
            return product.Images[0].secure_url;
        }
        return 'https://placehold.co/40x40?text=No';
    };

    const handleSelect = (product) => {
        setQuery('');
        setShowSuggestions(false);
        navigate(`/product/${product._id || product.id}`);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (suggestions.length > 0) {
            handleSelect(suggestions[0]);
        }
    };

    return (
        <div ref={wrapperRef} className="search-wrapper" style={{ position: 'relative', width: '100%', maxWidth: '280px' }}>
            <form onSubmit={handleSubmit}>
                <div style={{ position: 'relative' }}>
                    <span style={{
                        position: 'absolute',
                        left: '12px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        <SearchIcon />
                    </span>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t('search_placeholder') || 'Search products...'}
                        onFocus={() => query.length > 0 && setShowSuggestions(true)}
                        className="shiny-input"
                        style={{
                            width: '100%',
                            padding: '0.5rem 1rem 0.5rem 2.5rem',
                            borderRadius: '25px',
                            /* Border handled by class in dark mode */
                            background: 'var(--surface-color)',
                            outline: 'none',
                            transition: 'box-shadow 0.2s, border-color 0.2s',
                            fontSize: '0.9rem',
                            color: 'var(--text-primary)'
                        }}
                    />
                </div>
            </form>
            {showSuggestions && suggestions.length > 0 && (
                <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: 0,
                    right: 0,
                    background: 'var(--surface-color)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '0.5rem',
                    maxHeight: '320px',
                    overflowY: 'auto',
                    zIndex: 1000,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                }}>
                    {suggestions.map(product => (
                        <div
                            key={product._id || product.id}
                            onClick={() => handleSelect(product)}
                            style={{
                                padding: '0.6rem',
                                cursor: 'pointer',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                transition: 'background 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--background-color)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                            <img
                                src={getProductImage(product)}
                                alt={product.name}
                                style={{ width: 44, height: 44, borderRadius: '8px', objectFit: 'cover' }}
                            />
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {product.name}
                                </div>
                                <div style={{ color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: 500 }}>
                                    {product.finalPrice || product.price} EGP
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <style>{`
                @media (max-width: 768px) {
                    .search-wrapper {
                        max-width: 100% !important;
                    }
                    .search-suggestions {
                        position: fixed !important;
                        top: 60px !important;
                        left: 10px !important;
                        right: 10px !important;
                        width: auto !important;
                        max-height: 50vh !important;
                        box-shadow: 0 10px 40px rgba(0,0,0,0.2) !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default SearchInput;
