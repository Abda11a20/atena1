import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const CouponSection = ({ coupons = [] }) => {
    const { t } = useTranslation();
    const [copiedId, setCopiedId] = useState(null);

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
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '1.5rem'
            }}>
                {(!coupons || coupons.length === 0) ? (
                    // Creative Empty State
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="empty-coupons"
                        style={{
                            gridColumn: '1 / -1',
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

                        {/* Decorative background circles */}
                        <div style={{ position: 'absolute', top: -50, left: -50, width: 150, height: 150, background: 'rgba(255,164,28,0.1)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', bottom: -30, right: -30, width: 100, height: 100, background: 'rgba(79,172,254,0.1)', borderRadius: '50%' }} />
                    </motion.div>
                ) : (
                    // Active Coupons List
                    <AnimatePresence>
                        {coupons.map((coupon, index) => (
                            <motion.div
                                key={coupon._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="coupon-card"
                                style={{
                                    background: 'var(--surface-color)', /* Use variable */
                                    borderRadius: '16px',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    boxShadow: 'var(--shadow-md)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    height: '140px'
                                }}
                                onClick={() => copyToClipboard(coupon.code, coupon._id)}
                            >
                                {/* Left Side: Discount Amount */}
                                <div style={{
                                    width: '110px',
                                    background: 'linear-gradient(135deg, var(--primary-color), #38bdf8)', /* Use theme vars */
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white',
                                    position: 'relative',
                                    borderRight: '2px dashed rgba(255,255,255,0.3)'
                                }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 800 }}>
                                        {coupon.discountAmount}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.9 }}>
                                        {coupon.discountType === 'percentage' ? '%' : 'EGP'} OFF
                                    </div>
                                    {/* Semi-circles for ticket effect */}
                                    <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--background-color)' }} />
                                    <div style={{ position: 'absolute', bottom: '-10px', right: '-10px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--background-color)' }} />
                                </div>

                                {/* Right Side: Info & Code */}
                                <div style={{ flex: 1, padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                    <p style={{ margin: '0 0 0.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                        {t('couponCode') || 'COUPON CODE'}
                                    </p>
                                    <h3 style={{
                                        margin: 0,
                                        color: 'var(--text-primary)', /* Fixed color */
                                        fontSize: '1.4rem',
                                        fontFamily: 'monospace',
                                        fontWeight: 700,
                                        letterSpacing: '1px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        {coupon.code}
                                        {copiedId === coupon._id && (
                                            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ fontSize: '0.8rem', color: '#4CAF50', background: 'rgba(76, 175, 80, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                                                {t('copied') || 'Copied'}
                                            </motion.span>
                                        )}
                                    </h3>
                                    <p style={{ margin: '0.5rem 0 0', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                        {t('expires') || 'Expires'}: {new Date(coupon.toDate).toLocaleDateString()}
                                    </p>
                                </div>

                                {/* Copy Icon Overlay */}
                                <div style={{
                                    position: 'absolute',
                                    right: '1rem',
                                    top: '1rem',
                                    opacity: 0.2,
                                    color: 'var(--text-primary)'
                                }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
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
