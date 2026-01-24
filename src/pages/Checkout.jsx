import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Icons
const PhoneIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const MapPinIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
    </svg>
);

const TagIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
    </svg>
);

const TruckIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13"></rect>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
        <circle cx="5.5" cy="18.5" r="2.5"></circle>
        <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </svg>
);

const CreditCardIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
        <line x1="1" y1="10" x2="23" y2="10"></line>
    </svg>
);

const CheckCircleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

const ShoppingBagIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
);

const Checkout = () => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const { cartItems, cartTotal, fetchCart } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        phone: user?.phone || '',
        street: '',
        coupon: ''
    });
    const [loading, setLoading] = useState(false);
    const [couponApplied, setCouponApplied] = useState(false);

    const applyCoupon = () => {
        if (!formData.coupon.trim()) return;
        setCouponApplied(true);
    };

    const removeCoupon = () => {
        setCouponApplied(false);
        setFormData({ ...formData, coupon: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                phone: formData.phone,
                street: formData.street
            };
            if (couponApplied && formData.coupon.trim()) {
                payload.coupon = formData.coupon.toUpperCase();
            }

            await api.post('/order/', payload);
            await fetchCart();
            navigate('/orders');
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    // Input wrapper style  
    const inputWrapperStyle = {
        position: 'relative',
        marginBottom: '1rem'
    };

    const iconStyle = {
        position: 'absolute',
        left: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--text-secondary)',
        display: 'flex',
        alignItems: 'center',
        pointerEvents: 'none'
    };

    const inputStyle = {
        width: '100%',
        padding: '0.85rem',
        paddingLeft: '44px',
        borderRadius: '10px',
        border: '1px solid var(--border-color)',
        outline: 'none',
        backgroundColor: 'var(--surface-color)',
        color: 'var(--text-primary)',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        fontFamily: 'inherit',
        fontSize: '0.95rem'
    };

    if (!user) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}><ShoppingBagIcon /></div>
                <h2>{t('pleaseLogin') || 'Please login to checkout'}</h2>
                <Link to="/login">
                    <Button style={{ marginTop: '1rem' }}>{t('login') || 'Login'}</Button>
                </Link>
            </div>
        );
    }

    if (!cartItems || cartItems.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '3rem' }}>🛒</div>
                <h2>{t('cartEmpty') || 'Your cart is empty'}</h2>
                <Link to="/">
                    <Button style={{ marginTop: '1rem' }}>{t('browseProducts') || 'Browse Products'}</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <span style={{ color: 'var(--primary-color)' }}><CheckCircleIcon /></span>
                <h1 style={{ margin: 0 }}>{t('checkout') || 'Checkout'}</h1>
            </div>

            <div className="checkout-layout grid" style={{ gridTemplateColumns: '1fr 360px', gap: '1.5rem', alignItems: 'start' }}>
                {/* Shipping Form */}
                <Card style={{ border: '1px solid var(--border-color)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <TruckIcon />
                        {t('shippingInfo') || 'Shipping Information'}
                    </h3>
                    <form id="checkout-form" onSubmit={handleSubmit}>
                        {/* Phone */}
                        <div style={inputWrapperStyle}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                {t('phone') || 'Phone Number'}
                            </label>
                            <div style={{ position: 'relative' }}>
                                <span style={iconStyle}><PhoneIcon /></span>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    required
                                    placeholder="01xxxxxxxxx"
                                    style={inputStyle}
                                    onFocus={(e) => { e.target.style.borderColor = 'var(--primary-color)'; e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'; }}
                                    onBlur={(e) => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.boxShadow = 'none'; }}
                                />
                            </div>
                        </div>

                        {/* Address */}
                        <div style={inputWrapperStyle}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                {t('address') || 'Shipping Address'}
                            </label>
                            <div style={{ position: 'relative' }}>
                                <span style={iconStyle}><MapPinIcon /></span>
                                <input
                                    type="text"
                                    value={formData.street}
                                    onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                                    required
                                    placeholder={t('enterAddress') || 'Enter your full address'}
                                    style={inputStyle}
                                    onFocus={(e) => { e.target.style.borderColor = 'var(--primary-color)'; e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'; }}
                                    onBlur={(e) => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.boxShadow = 'none'; }}
                                />
                            </div>
                        </div>

                        {/* Coupon Section */}
                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.5rem', fontWeight: 500 }}>
                                <TagIcon />
                                {t('couponCode') || 'Coupon Code'}
                                <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>({t('optional') || 'Optional'})</span>
                            </label>

                            {!couponApplied ? (
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <input
                                        type="text"
                                        value={formData.coupon}
                                        onChange={(e) => setFormData({ ...formData, coupon: e.target.value.toUpperCase() })}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), applyCoupon())}
                                        placeholder="e.g., WELCOME10"
                                        style={{
                                            flexGrow: 1,
                                            padding: '0.75rem 1rem',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border-color)',
                                            fontFamily: 'monospace',
                                            textTransform: 'uppercase',
                                            background: 'var(--surface-color)',
                                            color: 'var(--text-primary)',
                                            fontSize: '0.95rem',
                                            letterSpacing: '1px'
                                        }}
                                    />
                                    <Button
                                        type="button"
                                        onClick={applyCoupon}
                                        disabled={!formData.coupon.trim()}
                                        variant="outline"
                                        style={{ whiteSpace: 'nowrap', borderRadius: '10px' }}
                                    >
                                        {t('apply') || 'Apply'}
                                    </Button>
                                </div>
                            ) : (
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '0.85rem 1rem',
                                    background: 'rgba(16, 185, 129, 0.1)',
                                    borderRadius: '10px',
                                    border: '1px solid var(--success-color)'
                                }}>
                                    <span style={{ color: 'var(--success-color)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                        🎫 {formData.coupon}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={removeCoupon}
                                        style={{
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--error-color)',
                                            cursor: 'pointer',
                                            padding: '0.25rem 0.5rem',
                                            fontSize: '0.9rem'
                                        }}
                                    >
                                        ✕ {t('remove') || 'Remove'}
                                    </button>
                                </div>
                            )}

                            {couponApplied && (
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                    ℹ️ {t('couponAppliedAtCheckout') || 'Coupon will be validated when placing order'}
                                </div>
                            )}
                        </div>

                        {/* Payment Method */}
                        <div style={{
                            padding: '1rem 1.25rem',
                            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.02) 100%)',
                            borderRadius: '12px',
                            border: '1px solid rgba(59, 130, 246, 0.2)'
                        }}>
                            <div className="flex items-center" style={{ gap: '0.75rem' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: 'var(--primary-color)',
                                    borderRadius: '10px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'white'
                                }}>
                                    <CreditCardIcon />
                                </div>
                                <div>
                                    <strong style={{ display: 'block' }}>{t('paymentMethod') || 'Payment Method'}</strong>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        💵 {t('cashOnDelivery') || 'Cash on Delivery'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </form>
                </Card>

                {/* Order Summary */}
                <Card style={{
                    position: 'sticky',
                    top: '80px',
                    border: '1px solid var(--border-color)',
                    background: 'linear-gradient(135deg, var(--surface-color) 0%, var(--background-color) 100%)'
                }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        📋 {t('orderSummary') || 'Order Summary'}
                    </h3>

                    {/* Items List */}
                    <div style={{ maxHeight: '220px', overflowY: 'auto', marginBottom: '1rem' }}>
                        {cartItems.map(item => {
                            const product = item.productId;
                            if (!product) return null;
                            const price = parseFloat(product.finalPrice || product.price) || 0;

                            return (
                                <div key={product._id} className="flex" style={{
                                    gap: '0.75rem',
                                    marginBottom: '0.75rem',
                                    paddingBottom: '0.75rem',
                                    borderBottom: '1px solid var(--border-color)',
                                    alignItems: 'center'
                                }}>
                                    <img
                                        src={product.Images?.[0]?.secure_url || 'https://placehold.co/50?text=Img'}
                                        alt={product.name}
                                        style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px' }}
                                        onError={(e) => { e.target.src = 'https://placehold.co/48?text=Img'; }}
                                    />
                                    <div style={{ flexGrow: 1, minWidth: 0 }}>
                                        <div style={{
                                            fontSize: '0.9rem',
                                            fontWeight: 500,
                                            textTransform: 'capitalize',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis'
                                        }}>
                                            {product.name}
                                        </div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                            {t('qty') || 'Qty'}: {item.quantity}
                                        </div>
                                    </div>
                                    <div style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--primary-color)' }}>
                                        {(price * item.quantity).toFixed(2)} EGP
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Totals */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                        <div className="flex justify-between" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <span>{t('subtotal') || 'Subtotal'}</span>
                            <span>{cartTotal.toFixed(2)} EGP</span>
                        </div>

                        {couponApplied && (
                            <div className="flex justify-between" style={{ color: 'var(--success-color)', fontSize: '0.9rem' }}>
                                <span>🎫 {formData.coupon}</span>
                                <span>{t('appliedAtCheckout') || 'Applied'}</span>
                            </div>
                        )}

                        <div className="flex justify-between" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <TruckIcon /> {t('shipping') || 'Shipping'}
                            </span>
                            <span style={{ color: 'var(--success-color)', fontWeight: 500 }}>{t('free') || 'Free'}</span>
                        </div>

                        <hr style={{ border: 'none', borderTop: '1px dashed var(--border-color)', margin: '0.5rem 0' }} />

                        <div className="flex justify-between" style={{ fontSize: '1.15rem', fontWeight: 'bold' }}>
                            <span>{t('total') || 'Total'}</span>
                            <span style={{ color: 'var(--primary-color)' }}>{cartTotal.toFixed(2)} EGP</span>
                        </div>

                        {couponApplied && (
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                                {t('discountAppliedAfter') || 'Discount calculated after validation'}
                            </div>
                        )}
                    </div>

                    <Button
                        type="submit"
                        form="checkout-form"
                        loading={loading}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                    >
                        <CheckCircleIcon />
                        {t('placeOrder') || 'Place Order'}
                    </Button>

                    <Link to="/cart" style={{
                        display: 'block',
                        textAlign: 'center',
                        marginTop: '0.75rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.85rem'
                    }}>
                        ← {t('backToCart') || 'Back to Cart'}
                    </Link>
                </Card>
            </div>
        </div>
    );
};

export default Checkout;
