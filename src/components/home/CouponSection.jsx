import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const CouponSection = ({ coupons = [] }) => {
    const { t } = useTranslation();
    const [copiedId, setCopiedId] = useState(null);

    // Filter valid coupons (toDate > now)
    const validCoupons = coupons.filter(coupon => new Date(coupon.toDate) > new Date());

    const copyToClipboard = (code, id) => {
        navigator.clipboard.writeText(code);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <section style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                <span style={{ fontSize: '1.8rem' }}>🎟️</span> {t('activeCoupons') || 'Discount Coupons'}
            </h2>

            <div style={{
                display: 'flex',
                gap: '1.5rem',
                overflowX: 'auto',
                padding: '1rem 0.5rem 2rem', // Bottom padding for shadow
                scrollBehavior: 'smooth',
                scrollbarWidth: 'none', // Firefox
                msOverflowStyle: 'none' // IE/Edge
            }} className="hide-scrollbar">
                {/* Add global style for hiding scrollbar if class not available, inline for safety */}
                <style>
                    {`
                    .hide-scrollbar::-webkit-scrollbar {
                        display: none;
                    }
                    `}
                </style>

                {(!validCoupons || validCoupons.length === 0) ? (
                    // Creative Empty State - Preserved
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="empty-coupons"
                        style={{
                            width: '100%',
                            background: 'linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%)',
                            borderRadius: '24px',
                            padding: '3rem',
                            textAlign: 'center',
                            border: '2px dashed #e0e0e0',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                            style={{ fontSize: '4rem', marginBottom: '1rem', display: 'inline-block' }}
                        >
                            😎
                        </motion.div>
                        <h3 style={{ margin: '0 0 0.5rem', color: '#333', fontSize: '1.4rem' }}>
                            {t('noCouponsTitle') || 'Oops! No coupons right now'}
                        </h3>
                        <p style={{ margin: 0, color: '#666', fontSize: '1.1rem' }}>
                            {t('noCouponsMessage') || 'متقلقش قريب هتلاقي كوبونات 😜'}
                        </p>
                    </motion.div>
                ) : (
                    // Active Coupons List - Horizontal Scroll
                    <AnimatePresence>
                        {validCoupons.map((coupon, index) => (
                            <motion.div
                                key={coupon._id}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => copyToClipboard(coupon.code, coupon._id)}
                                style={{
                                    flex: '0 0 auto',
                                    width: '280px',
                                    height: '100px',
                                    display: 'flex',
                                    background: 'var(--surface-color)',
                                    borderRadius: '12px',
                                    position: 'relative',
                                    cursor: 'pointer',
                                    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                                    overflow: 'hidden',
                                    // CSS Mask for ticket shape (notches)
                                    maskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 10.5px), radial-gradient(circle at 100% 50%, transparent 10px, black 10.5px)',
                                    maskComposite: 'intersect', // For standard browsers, might need polyfill or alternative approach for broad compatibility if simple mask doesn't work.
                                    WebkitMaskImage: 'radial-gradient(circle at 0 50%, transparent 10px, black 10.5px), radial-gradient(circle at 100% 50%, transparent 10px, black 10.5px)',
                                    WebkitMaskComposite: 'source-in'
                                }}
                            >
                                {/* Left Side: Discount Amount */}
                                <div style={{
                                    width: '90px',
                                    background: 'linear-gradient(135deg, var(--primary-color), #8b5cf6)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    position: 'relative',
                                    borderRight: '2px dashed rgba(255,255,255,0.4)'
                                }}>
                                    <span style={{ fontSize: '1.8rem', fontWeight: 800, lineHeight: 1 }}>
                                        {coupon.discountAmount}
                                    </span>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 600, opacity: 0.9, textTransform: 'uppercase' }}>
                                        {coupon.discountType === 'percentage' ? '% OFF' : 'EGP OFF'}
                                    </span>
                                </div>

                                {/* Right Side: Info & Code */}
                                <div style={{
                                    flex: 1,
                                    padding: '0.5rem 1rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    paddingLeft: '1.5rem' // Space from dashed line
                                }}>

                                    <div style={{
                                        fontSize: '0.7rem',
                                        color: 'var(--text-secondary)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px',
                                        marginBottom: '0.25rem'
                                    }}>
                                        {t('couponCode') || 'CODE'}
                                    </div>

                                    <div style={{
                                        fontSize: '1.2rem',
                                        fontFamily: 'monospace',
                                        fontWeight: 700,
                                        color: 'var(--text-primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        {coupon.code}
                                        {copiedId === coupon._id && (
                                            <motion.span
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                style={{
                                                    fontSize: '0.6rem',
                                                    color: 'white',
                                                    background: '#22c55e',
                                                    padding: '2px 6px',
                                                    borderRadius: '10px'
                                                }}
                                            >
                                                ✓
                                            </motion.span>
                                        )}
                                    </div>

                                    <div style={{
                                        fontSize: '0.65rem',
                                        color: 'var(--text-secondary)',
                                        marginTop: '0.25rem'
                                    }}>
                                        {t('expires') || 'Exp'}: {new Date(coupon.toDate).toLocaleDateString()}
                                    </div>

                                    {/* Copy Icon absolute */}
                                    <div style={{
                                        position: 'absolute',
                                        right: '0.8rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        opacity: 0.1,
                                        color: 'var(--text-primary)'
                                    }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                )}
            </div>
        </section>
    );
};

export default CouponSection;
