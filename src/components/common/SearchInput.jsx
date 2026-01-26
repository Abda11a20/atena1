import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Search Icon
const SearchIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const SearchInput = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const inputRef = useRef(null);

    // Sync local state with URL search param
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const urlSearch = params.get('search');
        if (urlSearch) {
            setSearchTerm(urlSearch);
        }
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${encodeURIComponent(searchTerm.trim())}`);
            if (inputRef.current) inputRef.current.blur();
        } else {
            navigate('/');
        }
    };

    const isRtl = i18n.dir() === 'rtl';

    return (
        <div className="search-wrapper" style={{ width: '100%', maxWidth: '600px', position: 'relative' }}>
            <form onSubmit={handleSearch} style={{ width: '100%', position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder={t('search_placeholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '0.6rem 1rem', // Slightly reduced padding for better mobile fit
                        paddingRight: isRtl ? '1rem' : '2.8rem',
                        paddingLeft: isRtl ? '2.8rem' : '1rem',
                        borderRadius: '50px',
                        border: '1px solid var(--border-color)',
                        background: 'var(--surface-color)',
                        color: 'var(--text-primary)',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                        outline: 'none',
                        height: '40px' // Enforce height
                    }}
                />
                <button
                    type="submit"
                    style={{
                        position: 'absolute',
                        right: isRtl ? 'auto' : '5px',
                        left: isRtl ? '5px' : 'auto',
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary-color)',
                        cursor: 'pointer',
                        padding: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'transform 0.2s',
                        height: '100%'
                    }}
                    aria-label="Search"
                >
                    <SearchIcon />
                </button>
            </form>
        </div>
    );
};

export default SearchInput;
