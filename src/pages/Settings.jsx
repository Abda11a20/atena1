import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Card from '../components/common/Card';
import ThemeToggleIcon from '../components/common/ThemeToggleIcon';

// Theme constants
const THEME_KEY = 'atena-theme';
const LANGUAGE_KEY = 'atena-language';

// Icons
const GlobeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
);

const SunIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
);

const ShoppingBagIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
);

const PackageIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
);

const CheckCircleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

const AlertCircleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
    </svg>
);

const Settings = () => {
    const { t, i18n } = useTranslation();
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem(THEME_KEY);
        return saved || 'light';
    });

    // Apply theme changes
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_KEY, theme);
    }, [theme]);

    const changeLanguage = (lang) => {
        i18n.changeLanguage(lang);
        localStorage.setItem(LANGUAGE_KEY, lang);
    };

    const changeTheme = (newTheme) => {
        setTheme(newTheme);
    };

    const purchaseRules = [
        {
            icon: '✅',
            title: 'Verify Product Details',
            description: 'Always check size, color, and specifications before adding to cart.'
        },
        {
            icon: '📍',
            title: 'Accurate Shipping Address',
            description: 'Ensure your delivery address is correct and complete to avoid delays.'
        },
        {
            icon: '💳',
            title: 'Secure Payment',
            description: 'We support Cash on Delivery. Payment is made upon receiving your order.'
        },
        {
            icon: '🎫',
            title: 'Apply Coupons',
            description: 'Enter valid coupon codes at checkout to get discounts on your order.'
        },
        {
            icon: '📦',
            title: 'Order Confirmation',
            description: 'You will receive order confirmation with tracking details via email.'
        },
        {
            icon: '🔄',
            title: 'Return Policy',
            description: 'Items can be returned within 14 days if unused and in original packaging.'
        }
    ];

    const receivingTips = [
        {
            icon: '📱',
            title: 'Keep Your Phone Ready',
            description: 'The delivery person will call you before arrival. Keep your phone accessible.'
        },
        {
            icon: '🔍',
            title: 'Inspect Before Accepting',
            description: 'Check the package for any visible damage before signing for delivery.'
        },
        {
            icon: '📝',
            title: 'Verify Contents',
            description: 'Open the package in front of the delivery person to verify all items are correct.'
        },
        {
            icon: '📸',
            title: 'Document Issues',
            description: 'If there\'s any problem, take photos and contact support immediately.'
        },
        {
            icon: '⏰',
            title: 'Be Available',
            description: 'Make sure someone is available at the delivery address during delivery hours.'
        },
        {
            icon: '💰',
            title: 'Prepare Exact Amount',
            description: 'For Cash on Delivery, have the exact amount ready to speed up the process.'
        }
    ];

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <span style={{ fontSize: '1.5rem' }}>⚙️</span>
                <h1 style={{ margin: 0 }}>{t('settings') || 'Settings'}</h1>
            </div>

            {/* Theme Section */}
            <Card style={{ marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                    }}>
                        <ThemeToggleIcon theme={theme} />
                    </div>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{t('appearance') || 'Appearance'}</h2>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            {t('selectTheme') || 'Choose your preferred theme'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => changeTheme('light')}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            borderRadius: '12px',
                            border: theme === 'light' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                            background: theme === 'light' ? 'rgba(59, 130, 246, 0.1)' : 'var(--surface-color)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        <span style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: '#fef3c7',
                            color: '#f59e0b'
                        }}>
                            <ThemeToggleIcon theme="light" />
                        </span>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 600 }}>{t('lightMode') || 'Light Mode'}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                {i18n.language === 'ar' ? 'مظهر فاتح' : 'Bright appearance'}
                            </div>
                        </div>
                        {theme === 'light' && <CheckCircleIcon />}
                    </button>

                    <button
                        onClick={() => changeTheme('dark')}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            borderRadius: '12px',
                            border: theme === 'dark' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                            background: theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'var(--surface-color)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        <span style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            background: '#1e293b',
                            color: '#94a3b8'
                        }}>
                            <ThemeToggleIcon theme="dark" />
                        </span>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 600 }}>{t('darkMode') || 'Dark Mode'}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                {i18n.language === 'ar' ? 'مظهر داكن' : 'Dark appearance'}
                            </div>
                        </div>
                        {theme === 'dark' && <CheckCircleIcon />}
                    </button>
                </div>
            </Card>

            {/* Language Section */}
            <Card style={{ marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                    }}>
                        <GlobeIcon />
                    </div>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{t('language') || 'Language'}</h2>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            {t('selectLanguage') || 'Select your preferred language'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => changeLanguage('en')}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            borderRadius: '12px',
                            border: i18n.language === 'en' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                            background: i18n.language === 'en' ? 'rgba(59, 130, 246, 0.1)' : 'var(--surface-color)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        <span style={{ fontSize: '1.5rem' }}>🇺🇸</span>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 600 }}>English</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>United States</div>
                        </div>
                        {i18n.language === 'en' && <CheckCircleIcon />}
                    </button>

                    <button
                        onClick={() => changeLanguage('ar')}
                        style={{
                            flex: 1,
                            padding: '1rem',
                            borderRadius: '12px',
                            border: i18n.language === 'ar' ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                            background: i18n.language === 'ar' ? 'rgba(59, 130, 246, 0.1)' : 'var(--surface-color)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        <span style={{ fontSize: '1.5rem' }}>🇸🇦</span>
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 600 }}>العربية</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Saudi Arabia</div>
                        </div>
                        {i18n.language === 'ar' && <CheckCircleIcon />}
                    </button>
                </div>
            </Card>

            {/* Purchase Rules Section */}
            <Card style={{ marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                    }}>
                        <ShoppingBagIcon />
                    </div>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{t('purchaseRules') || 'Purchase Guidelines'}</h2>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            {t('purchaseRulesDesc') || 'Important rules to follow when making purchases'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    {purchaseRules.map((rule, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                background: 'var(--background-color)',
                                border: '1px solid var(--border-color)'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <span style={{ fontSize: '1.25rem' }}>{rule.icon}</span>
                                <div>
                                    <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>{rule.title}</h4>
                                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                        {rule.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Receiving Tips Section */}
            <Card style={{ border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                    }}>
                        <PackageIcon />
                    </div>
                    <div>
                        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>{t('receivingTips') || 'Product Receiving Tips'}</h2>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            {t('receivingTipsDesc') || 'Tips for a smooth delivery experience'}
                        </p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    {receivingTips.map((tip, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                background: 'var(--background-color)',
                                border: '1px solid var(--border-color)'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                                <span style={{ fontSize: '1.25rem' }}>{tip.icon}</span>
                                <div>
                                    <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem' }}>{tip.title}</h4>
                                    <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                        {tip.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Important Notice */}
                <div style={{
                    marginTop: '1.5rem',
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'rgba(245, 158, 11, 0.1)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem'
                }}>
                    <AlertCircleIcon />
                    <div>
                        <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem', color: '#d97706' }}>
                            {t('importantNote') || 'Important Note'}
                        </h4>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                            {t('importantNoteDesc') || 'If you face any issues with your delivery, please contact our customer support within 24 hours for quick resolution.'}
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Settings;
