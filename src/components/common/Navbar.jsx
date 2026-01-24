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
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

    // Direction stays LTR always (as per user request)
    useEffect(() => {
        document.body.dir = 'ltr';
    }, []);

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!e.target.closest('.profile-dropdown')) {
                setShowProfileMenu(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileMenuOpen]);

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

    // Check if user is admin (handle both lowercase and uppercase)
    const isAdmin = user?.role === 'admin' || user?.role === 'ADMIN' || user?.isAdmin;

    // Handle logout with redirect
    const handleLogout = () => {
        setShowProfileMenu(false);
        setMobileMenuOpen(false);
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
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="3" x2="9" y2="21"></line>
            <line x1="9" y1="9" x2="21" y2="9"></line>
        </svg>
    );

    const LoginIcon = () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 22h7v-20h-7" />
            <line x1="13" y1="2" x2="13" y2="22" />
            <circle cx="6" cy="9" r="3" />
            <path d="M3 21v-5a3 3 0 0 1 6 0v5" />
            <path d="M9 13l2 -1" />
        </svg>
    );

    const LogoutIcon = () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 22h7v-20h-7" />
            <line x1="13" y1="2" x2="13" y2="22" />
            <circle cx="6" cy="9" r="3" />
            <path d="M3 21v-5a3 3 0 0 1 6 0v5" />
            <path d="M9 14l-2 2" />
        </svg>
    );

    const SettingsIcon = () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
    );

    const SignupIcon = () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="8.5" cy="7" r="4"></circle>
            <line x1="20" y1="8" x2="20" y2="14"></line>
            <line x1="23" y1="11" x2="17" y2="11"></line>
        </svg>
    );

    const CloseIcon = () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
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

    const mobileNavItemStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '1rem',
        color: 'var(--text-primary)',
        textDecoration: 'none',
        borderRadius: '10px',
        marginBottom: '0.5rem',
        transition: 'background 0.2s',
        fontSize: '1rem',
        fontWeight: 500
    };

    return (
        <>
            <nav className="glass" style={{ padding: '0.6rem 1rem', position: 'sticky', top: 0, zIndex: 100 }}>
                <div className="container flex items-center" style={{ gap: '1rem' }}>
                    {/* Logo */}
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', flexShrink: 0 }}>
                        <img
                            src="/assets/logo.jpg"
                            alt="Atena Logo"
                            style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>Atena</span>
                    </Link>

                    {/* Search */}
                    <div className="search-container" style={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
                        <SearchInput />
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="flex items-center desktop-nav-item" style={{ gap: '0.25rem', flexShrink: 0 }}>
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
                                    <span
                                        className="shiny-badge"
                                        style={{
                                            position: 'absolute',
                                            top: '2px',
                                            right: '2px',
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
                                        className="shiny-avatar"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            width: '36px',
                                            height: '36px',
                                            padding: 0,
                                            borderRadius: '50%',
                                            cursor: 'pointer',
                                            marginLeft: '0.5rem',
                                            transition: 'all 0.2s',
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

                    {/* Mobile Navigation Elements */}
                    <div className="flex items-center show-mobile-flex" style={{ gap: '0.8rem', flexShrink: 0 }}>

                        {/* Profile Icon (Mobile) - Opens Profile Menu directly or Login if guest */}
                        {user ? (
                            <div className="profile-dropdown" style={{ position: 'relative' }}>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowProfileMenu(!showProfileMenu);
                                    }}
                                    className="shiny-avatar"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '36px',
                                        height: '36px',
                                        padding: 0,
                                        borderRadius: '50%',
                                        cursor: 'pointer',
                                        marginLeft: '0.5rem',
                                        transition: 'all 0.2s',
                                        fontSize: '0.9rem',
                                        fontWeight: 600
                                    }}
                                    title={user.name}
                                >
                                    {getInitials(user.name)}
                                </button>
                                {/* Dropdown Menu (Reused from desktop) */}
                                {showProfileMenu && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '120%',
                                        right: '-10px',
                                        marginTop: '0.5rem',
                                        background: 'var(--surface-color)',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '12px',
                                        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
                                        minWidth: '200px',
                                        overflow: 'hidden',
                                        zIndex: 1000
                                    }}>
                                        <div style={{
                                            padding: '1rem',
                                            borderBottom: '1px solid var(--border-color)',
                                            background: 'var(--background-color)'
                                        }}>
                                            <p style={{ margin: 0, fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                                                {user.name}
                                            </p>
                                        </div>
                                        <Link to="/profile" onClick={() => setShowProfileMenu(false)} style={dropdownItemStyle}>
                                            <UserIcon /> <span>{t('profile') || 'My Account'}</span>
                                        </Link>
                                        <Link to="/settings" onClick={() => setShowProfileMenu(false)} style={dropdownItemStyle}>
                                            <SettingsIcon /> <span>{t('settings') || 'Settings'}</span>
                                        </Link>
                                        <div style={{ borderTop: '1px solid var(--border-color)' }}>
                                            <button onClick={handleLogout} style={{ ...dropdownItemStyle, color: '#ef4444' }}>
                                                <LogoutIcon /> <span>{t('logout') || 'Logout'}</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" style={{ color: 'var(--primary-color)' }}>
                                <UserIcon />
                            </Link>
                        )}

                        {/* Hamburger Menu Button */}
                        <button
                            className="hamburger-menu"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '36px',
                                height: '36px',
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                padding: 0,
                                color: 'var(--text-primary)'
                            }}
                            aria-label="Toggle menu"
                        >
                            <div className={`hamburger-icon ${mobileMenuOpen ? 'open' : ''}`}>
                                <span style={{ display: 'block', width: '22px', height: '2px', background: 'currentColor', transition: 'all 0.3s', borderRadius: '2px' }}></span>
                                <span style={{ display: 'block', width: '22px', height: '2px', background: 'currentColor', transition: 'all 0.3s', borderRadius: '2px', marginTop: '5px' }}></span>
                                <span style={{ display: 'block', width: '14px', height: '2px', background: 'currentColor', transition: 'all 0.3s', borderRadius: '2px', marginTop: '5px', marginLeft: 'auto' }}></span>
                            </div>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Navigation Overlay */}
            <div
                className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.5)',
                    zIndex: 998,
                    opacity: mobileMenuOpen ? 1 : 0,
                    visibility: mobileMenuOpen ? 'visible' : 'hidden',
                    transition: 'all 0.3s ease'
                }}
            />

            {/* Mobile Navigation Menu */}
            <div
                className={`mobile-nav-menu ${mobileMenuOpen ? 'open' : ''}`}
                style={{
                    position: 'fixed',
                    top: 0,
                    right: mobileMenuOpen ? 0 : '-280px',
                    width: '280px',
                    height: '100%',
                    background: 'var(--surface-color)',
                    zIndex: 999,
                    transition: 'right 0.3s ease',
                    boxShadow: '-5px 0 20px rgba(0, 0, 0, 0.15)',
                    overflowY: 'auto'
                }}
            >
                {/* Mobile Nav Header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1rem',
                    borderBottom: '1px solid var(--border-color)'
                }}>
                    <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none' }}>
                        <img
                            src="/assets/logo.jpg"
                            alt="Atena Logo"
                            style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <span style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>Atena</span>
                    </Link>
                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        style={{
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-primary)'
                        }}
                    >
                        <CloseIcon />
                    </button>
                </div>

                {/* Mobile Nav Items */}
                <div style={{ padding: '1rem' }}>
                    {/* Products link - Always visible */}
                    <Link
                        to="/"
                        onClick={() => setMobileMenuOpen(false)}
                        style={mobileNavItemStyle}
                    >
                        <HomeIcon />
                        <span>{t('products')}</span>
                    </Link>

                    {/* Cart Link (Mobile) */}
                    <Link
                        to="/cart"
                        onClick={() => setMobileMenuOpen(false)}
                        style={mobileNavItemStyle}
                    >
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <CartIcon />
                            {cartItems?.length > 0 && (
                                <span
                                    className="shiny-badge"
                                    style={{
                                        position: 'absolute',
                                        top: '-8px',
                                        right: '-8px',
                                        fontSize: '0.6rem',
                                        width: '16px',
                                        height: '16px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 'bold'
                                    }}>
                                    {cartItems.length}
                                </span>
                            )}
                        </div>
                        <span>{t('cart')}</span>
                    </Link>

                    {user ? (
                        <>
                            {/* Logged in mobile menu items */}
                            <Link
                                to="/orders"
                                onClick={() => setMobileMenuOpen(false)}
                                style={mobileNavItemStyle}
                            >
                                <OrdersIcon />
                                <span>{t('orders') || 'Orders'}</span>
                            </Link>

                            {isAdmin && (
                                <Link
                                    to="/admin"
                                    onClick={() => setMobileMenuOpen(false)}
                                    style={mobileNavItemStyle}
                                >
                                    <AdminIcon />
                                    <span>{t('admin') || 'Admin'}</span>
                                </Link>
                            )}

                            <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '1rem', paddingTop: '1rem' }}>
                                <Link
                                    to="/profile"
                                    onClick={() => setMobileMenuOpen(false)}
                                    style={mobileNavItemStyle}
                                >
                                    <UserIcon />
                                    <span>{t('profile') || 'My Account'}</span>
                                </Link>
                                <Link
                                    to="/settings"
                                    onClick={() => setMobileMenuOpen(false)}
                                    style={mobileNavItemStyle}
                                >
                                    <SettingsIcon />
                                    <span>{t('settings') || 'Settings'}</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    style={{
                                        ...mobileNavItemStyle,
                                        color: '#ef4444',
                                        width: '100%',
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        textAlign: 'left'
                                    }}
                                >
                                    <LogoutIcon />
                                    <span>{t('logout') || 'Logout'}</span>
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Logged out mobile menu items */}
                            <Link
                                to="/login"
                                onClick={() => setMobileMenuOpen(false)}
                                style={mobileNavItemStyle}
                            >
                                <LoginIcon />
                                <span>{t('login')}</span>
                            </Link>
                            <Link
                                to="/signup"
                                onClick={() => setMobileMenuOpen(false)}
                                style={{
                                    ...mobileNavItemStyle,
                                    background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
                                    color: 'white'
                                }}
                            >
                                <SignupIcon />
                                <span>{t('signup')}</span>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default Navbar;
