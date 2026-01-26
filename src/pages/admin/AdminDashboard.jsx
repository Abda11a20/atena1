import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';

// Creative SVG Icons (Professional & Polished)
const ProductsIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
);

const AddIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
    </svg>
);

const DiscountIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
    </svg>
);

const CategoryIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1"></rect>
        <rect x="14" y="3" width="7" height="7" rx="1"></rect>
        <rect x="14" y="14" width="7" height="7" rx="1"></rect>
        <rect x="3" y="14" width="7" height="7" rx="1"></rect>
    </svg>
);

const CouponIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path>
        <path d="M9 12h6"></path>
    </svg>
);

const AdminDashboard = () => {
    const { user } = useAuth();
    const { t } = useTranslation();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: 'spring', stiffness: 300, damping: 24 }
        }
    };

    const menuItems = [
        {
            title: t('manageProducts'),
            icon: <ProductsIcon />,
            link: '/admin/products',
            color: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            glowColor: '#8b5cf6',
            desc: t('manageProductsDesc')
        },
        {
            title: t('addProduct'),
            icon: <AddIcon />,
            link: '/admin/products/add',
            color: 'linear-gradient(135deg, #3b82f6 0%, #14b8a6 100%)',
            glowColor: '#0ea5e9',
            desc: t('addProductDesc')
        },
        {
            title: t('manageCategories'),
            icon: <CategoryIcon />,
            link: '/admin/categories',
            color: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
            glowColor: '#f97316',
            desc: t('manageCategoriesDesc')
        },
        {
            title: t('manageCoupons'),
            icon: <CouponIcon />,
            link: '/admin/coupons',
            color: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
            glowColor: '#db2777',
            desc: t('manageCouponsDesc')
        },
        {
            title: t('globalDiscount'),
            icon: <DiscountIcon />,
            link: '/admin/discount',
            color: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
            glowColor: '#10b981',
            desc: t('globalDiscountDesc')
        }
    ];

    if (!user) {
        return <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>Loading...</div>;
    }

    if (user.role !== 'admin' && user.role !== 'ADMIN' && !user.isAdmin) {
        return <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--error-color)' }}>Access Denied</div>;
    }

    return (
        <div className="container" style={{ padding: '3rem 0', minHeight: '80vh' }}>
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                style={{ marginBottom: '4rem', textAlign: 'center' }}
            >
                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    marginBottom: '1rem',
                    background: 'linear-gradient(135deg, #FF0080 0%, #7928CA 50%, #FF0080 100%)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline-block',
                    filter: 'drop-shadow(0 0 15px rgba(121, 40, 202, 0.3))',
                    animation: 'gradient 3s linear infinite',
                    letterSpacing: '-1px'
                }}>
                    {t('adminDashboard')}
                </h1>
                <style>
                    {`
                        @keyframes gradient {
                            0% { background-position: 0% 50%; }
                            50% { background-position: 100% 50%; }
                            100% { background-position: 0% 50%; }
                        }
                    `}
                </style>
                <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1.5rem',
                    fontWeight: 500,
                    maxWidth: '600px',
                    margin: '0 auto',
                    lineHeight: 1.6
                }}>
                    {t('welcomeAdmin', { name: user?.name || user?.firstName || 'Admin' })}
                </p>
            </motion.div>

            {/* Grid Section */}
            <motion.div
                className="grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem',
                    padding: '0 1rem'
                }}
            >
                {menuItems.map((item, index) => (
                    <motion.div key={index} variants={itemVariants}>
                        <Link to={item.link} style={{ textDecoration: 'none' }}>
                            <motion.div
                                whileHover={{
                                    y: -8,
                                    boxShadow: `0 20px 40px rgba(0,0,0,0.12), 0 0 0 2px ${item.glowColor}40, 0 0 30px ${item.glowColor}30`
                                }}
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    background: 'var(--surface-color)',
                                    borderRadius: '24px',
                                    padding: '2rem',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    border: '1px solid var(--border-color)',
                                    transition: 'all 0.3s ease',
                                    boxShadow: `0 4px 20px rgba(0,0,0,0.05), 0 0 0 1px ${item.glowColor}20, 0 0 20px ${item.glowColor}15`
                                }}
                            >
                                {/* Gradient Background Blur */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-50px',
                                    right: '-50px',
                                    width: '100px',
                                    height: '100px',
                                    background: item.color,
                                    filter: 'blur(50px)',
                                    opacity: 0.15,
                                    borderRadius: '50%'
                                }} />

                                {/* Icon Container */}
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '16px',
                                    background: item.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem',
                                    color: 'white',
                                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                                }}>
                                    {item.icon}
                                </div>

                                {/* Text Content */}
                                <h3 style={{
                                    fontSize: '1.25rem',
                                    marginBottom: '0.5rem',
                                    color: 'var(--text-primary)',
                                    fontWeight: 700
                                }}>
                                    {item.title}
                                </h3>
                                <p style={{
                                    color: 'var(--text-secondary)',
                                    fontSize: '0.9rem',
                                    lineHeight: 1.5,
                                    margin: 0
                                }}>
                                    {item.desc}
                                </p>

                                {/* Arrow Indicator */}
                                <div style={{
                                    marginTop: 'auto',
                                    paddingTop: '1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                    color: 'var(--primary-color)'
                                }}>
                                    {t('access')}
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </div>
                            </motion.div>
                        </Link>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default AdminDashboard;
