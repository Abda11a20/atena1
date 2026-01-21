import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import SearchInput from './SearchInput';
import ThemeToggleIcon from './ThemeToggleIcon';

// Theme constants
const THEME_KEY = 'atena-theme';
const LANGUAGE_KEY = 'atena-language';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const location = useLocation();
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const navigate = useNavigate();
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem(THEME_KEY);
        return saved || 'light';
    });

    // Auth pages where we show limited navbar
    const authPages = ['/login', '/signup', '/forgot-password', '/reset-password'];
    const isAuthPage = authPages.some(page => location.pathname.startsWith(page));

    // Apply theme on mount and changes
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_KEY, theme);
    }, [theme]);

    // Apply RTL direction
    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.profile-dropdown')) {
                setShowProfileMenu(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    // Toggle theme
    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    // Toggle language
    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(newLang);
        localStorage.setItem(LANGUAGE_KEY, newLang);
    };

    // Current page checks
    const isLoginPage = location.pathname === '/login';
    const isSignupPage = location.pathname === '/signup';

    // Get user initials (first letter only)
    const getInitials = (name) => {
        return name?.charAt(0).toUpperCase() || 'U';
    };

    // Check if user is admin
    const isAdmin = user?.role === 'admin' || user?.isAdmin;

    // Handle logout with redirect
    const handleLogout = () => {
        setShowProfileMenu(false);
        logout();
        navigate('/');
    };

    // Navbar Icons
    const HomeIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
    );

    const CartIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
    );

    const UserIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
        </svg>
    );

    const OrdersIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
    );

    const AdminIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
    );

    const LoginIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
            <polyline points="10 17 15 12 10 7"></polyline>
            <line x1="15" y1="12" x2="3" y2="12"></line>
        </svg>
    );

    const LogoutIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
    );

    const SettingsIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
    );

    const ChevronDownIcon = () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
    );

    const SunIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
    );

    const MoonIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
    );

    const navLinkStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.35rem',
        fontWeight: 500,
        fontSize: '0.85rem',
        color: 'var(--text-primary)',
        textDecoration: 'none',
        padding: '0.5rem 0.75rem',
        borderRadius: '8px',
        transition: 'background 0.2s, color 0.2s',
        whiteSpace: 'nowrap'
    };

    const iconButtonStyle = {
        background: 'none',
        border: '1px solid var(--border-color)',
        fontSize: '1rem',
        cursor: 'pointer',
        padding: '0.4rem 0.5rem',
        borderRadius: '6px',
        marginLeft: '0.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-primary)',
        transition: 'all 0.2s'
    };

    const dropdownItemStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        color: 'var(--text-primary)',
        textDecoration: 'none',
        transition: 'background 0.2s',
        width: '100%',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '0.9rem',
        textAlign: 'left'
    };

    return (
        <nav className="glass" style={{ padding: '0.6rem 1rem', position: 'sticky', top: 0, zIndex: 100 }}>
            <div className="container flex items-center" style={{ gap: '1rem' }}>
                {/* Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', flexShrink: 0 }}>
                    <img
                        src="/3f63e402-92f6-445c-aca4-f253f6623195.jpg"
                        alt="Atena Logo"
                        style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>Atena</span>
                </Link>

                {/* Search */}
                <div style={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
                    <SearchInput />
                </div>

                {/* Navigation Links */}
                <div className="flex items-center" style={{ gap: '0.25rem', flexShrink: 0 }}>
                    <Link to="/" style={navLinkStyle}>
                        <HomeIcon />
                        <span>{t('products')}</span>
                    </Link>

                    {/* Cart - Only show when logged in */}
                    {user && (
                        <Link to="/cart" style={{ ...navLinkStyle, position: 'relative' }}>
                            <CartIcon />
                            <span>{t('cart')}</span>
                            {cartItems?.length > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '2px',
                                    right: '2px',
                                    background: 'var(--secondary-color)',
                                    color: 'white',
                                    fontSize: '0.6rem',
                                    width: '14px',
                                    height: '14px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>
                    )}

                    {user ? (
                        <>
                            <Link to="/orders" style={navLinkStyle}>
                                <OrdersIcon />
                                <span>{t('orders') || 'Orders'}</span>
                            </Link>
                            {/* Admin link - Only show for admin users */}
                            {isAdmin && (
                                <Link to="/admin" style={navLinkStyle}>
                                    <AdminIcon />
                                    <span>{t('admin') || 'Admin'}</span>
                                </Link>
                            )}

                            {/* Profile Dropdown - Circular avatar with first letter only */}
                            <div className="profile-dropdown" style={{ position: 'relative' }}>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowProfileMenu(!showProfileMenu);
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '36px',
                                        height: '36px',
                                        padding: 0,
                                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                        border: 'none',
                                        borderRadius: '50%',
                                        cursor: 'pointer',
                                        marginLeft: '0.5rem',
                                        transition: 'all 0.2s',
                                        color: 'white',
                                        fontSize: '0.9rem',
                                        fontWeight: 600
                                    }}
                                    title={user.name}
                                >
                                    {getInitials(user.name)}
                                </button>

                                {/* Dropdown Menu */}
                                {showProfileMenu && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '100%',
                                        right: 0,
                                        marginTop: '0.5rem',
                                        background: 'var(--surface-color)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '12px',
                                        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                                        minWidth: '220px',
                                        overflow: 'hidden',
                                        zIndex: 1000
                                    }}>
                                        {/* User Info Header */}
                                        <div style={{
                                            padding: '1rem',
                                            borderBottom: '1px solid var(--border-color)',
                                            background: 'var(--background-color)'
                                        }}>
                                            <p style={{ margin: 0, fontWeight: 600, fontSize: '0.95rem' }}>
                                                {user.name}
                                            </p>
                                            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                {user.email}
                                            </p>
                                        </div>

                                        <Link
                                            to="/profile"
                                            onClick={() => setShowProfileMenu(false)}
                                            style={dropdownItemStyle}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--background-color)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <UserIcon />
                                            <span>{t('profile') || 'My Account'}</span>
                                        </Link>
                                        <Link
                                            to="/settings"
                                            onClick={() => setShowProfileMenu(false)}
                                            style={dropdownItemStyle}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--background-color)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                        >
                                            <SettingsIcon />
                                            <span>{t('settings') || 'Settings'}</span>
                                        </Link>

                                        <div style={{ borderTop: '1px solid var(--border-color)' }}>
                                            <button
                                                onClick={handleLogout}
                                                style={{
                                                    ...dropdownItemStyle,
                                                    color: '#ef4444'
                                                }}
                                                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                            >
                                                <LogoutIcon />
                                                <span>{t('logout') || 'Logout'}</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Show login button only if NOT on login page */}
                            {!isLoginPage && (
                                <Link to="/login" style={navLinkStyle}>
                                    <LoginIcon />
                                    <span>{t('login')}</span>
                                </Link>
                            )}

                            {/* Show signup button only if NOT on signup page */}
                            {!isSignupPage && (
                                <Link to="/signup" className="btn btn-primary" style={{
                                    padding: '0.4rem 0.8rem',
                                    fontSize: '0.8rem',
                                    borderRadius: '6px',
                                    marginLeft: '0.25rem'
                                }}>
                                    {t('signup')}
                                </Link>
                            )}

                            {/* Language Toggle - Only show when NOT logged in */}
                            <button
                                onClick={toggleLanguage}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '36px',
                                    height: '36px',
                                    padding: 0,
                                    background: 'var(--surface-color)',
                                    border: '1px solid var(--border-color)',
                                    borderRadius: '50%',
                                    cursor: 'pointer',
                                    marginLeft: '0.5rem',
                                    transition: 'all 0.2s',
                                    color: 'var(--text-primary)',
                                    fontSize: '0.75rem',
                                    fontWeight: 600
                                }}
                                title={i18n.language === 'en' ? 'التحويل للعربية' : 'Switch to English'}
                            >
                                {i18n.language === 'en' ? 'AR' : 'EN'}
                            </button>

                            {/* Theme Toggle - Only show when NOT logged in */}
                            <button
                                onClick={toggleTheme}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '40px',
                                    height: '40px',
                                    padding: '6px',
                                    background: 'transparent',
                                    border: 'none',
                                    borderRadius: '50%',
                                    cursor: 'pointer',
                                    marginLeft: '0.5rem',
                                    transition: 'all 0.3s'
                                }}
                                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                            >
                                <ThemeToggleIcon theme={theme} />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
