import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import LogoLoader from '../components/common/LogoLoader';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Icons
const CartIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
);

const TrashIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
);

const MinusIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

const PlusIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

const CheckoutIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
);

const ShoppingBagIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
);

const ArrowLeftIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
);

const Cart = () => {
    const { cartItems, cartTotal, removeFromCart, updateCartItem, loading } = useCart();
    const { user } = useAuth();
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [updating, setUpdating] = useState(null);

    const handleQuantityChange = async (productId, newQty) => {
        if (newQty < 1) return;
        setUpdating(productId);
        try {
            await updateCartItem(productId, newQty);
        } catch (error) {
            // Error is handled in context or by toast
        } finally {
            setUpdating(null);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await removeFromCart(productId);
        } catch (error) {
            // Error handled
        }
    };

    if (!user) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '6rem 0' }}>
                <div style={{
                    color: 'var(--primary-color)',
                    marginBottom: '1.5rem',
                    background: 'rgba(99, 102, 241, 0.1)',
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto'
                }}>
                    <CartIcon />
                </div>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t('pleaseLogin') || 'Please login'}</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    {t('loginToViewCart') || 'Login to view your shopping cart items'}
                </p>
                <Link to="/login">
                    <Button size="large" style={{ padding: '0.8rem 2rem' }}>{t('login') || 'Login'}</Button>
                </Link>
            </div>
        );
    }

    if (loading && (!cartItems || cartItems.length === 0)) {
        return <div className="container" style={{ padding: '4rem 0' }}><LogoLoader /></div>;
    }

    if (!cartItems || cartItems.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '6rem 0', animation: 'fadeIn 0.5s ease' }}>
                <div style={{
                    color: 'var(--text-secondary)',
                    marginBottom: '1.5rem',
                    background: 'var(--surface-color)',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                }}>
                    <ShoppingBagIcon />
                </div>
                <h2 style={{ marginBottom: '0.5rem', fontSize: '1.8rem' }}>{t('cartEmpty') || 'Your cart is empty'}</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                    {t('startShopping') || 'Looks like you haven\'t added anything to your cart yet.'}
                </p>
                <Link to="/">
                    <Button style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.8rem 2rem',
                        fontSize: '1.1rem'
                    }}>
                        <ArrowLeftIcon />
                        {t('startShoppingCheck') || 'Start Shopping'}
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '3rem 0', minHeight: '80vh' }}>
            {/* Header */}
            <div style={{ marginBottom: '2.5rem' }}>
                <h1 style={{
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    marginBottom: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    {t('shoppingCart') || 'Shopping Cart'}
                    <span style={{
                        background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                        color: 'white',
                        padding: '0.2rem 0.8rem',
                        borderRadius: '20px',
                        fontSize: '1rem',
                        fontWeight: 600,
                        boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)'
                    }}>
                        {cartItems.length} {t('items') || 'Items'}
                    </span>
                </h1>
                <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                    <ArrowLeftIcon /> {t('continueShopping') || 'Continue Shopping'}
                </Link>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 380px',
                gap: '2.5rem',
                alignItems: 'start'
            }} className="cart-grid">

                {/* Cart Items Column */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {cartItems.map((item) => {
                        const product = item.productId;
                        if (!product) return null;

                        const image = product.Images?.[0]?.secure_url || 'https://placehold.co/150?text=No+Img';
                        const price = parseFloat(product.finalPrice || product.price) || 0;
                        const itemTotal = price * (item.quantity || 1);

                        return (
                            <div key={product._id}
                                className="shiny-card"
                                style={{
                                    background: 'var(--surface-color)',
                                    borderRadius: '16px',
                                    padding: '1.5rem',
                                    display: 'flex',
                                    gap: '1.5rem',
                                    boxShadow: 'var(--shadow-sm)',
                                    transition: 'transform 0.2s, box-shadow 0.2s',
                                    border: '1px solid var(--border-color)', /* Handled by class in dark mode */
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                                }}
                            >
                                {/* Image */}
                                <Link to={`/product/${product._id}`} style={{
                                    width: '120px',
                                    height: '120px',
                                    flexShrink: 0,
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    backgroundColor: 'var(--background-color)'
                                }}>
                                    <img
                                        src={image}
                                        alt={product.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                                    />
                                </Link>

                                {/* Content */}
                                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                                        <div>
                                            <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                                <h3 style={{
                                                    fontSize: '1.1rem',
                                                    fontWeight: 600,
                                                    marginBottom: '0.5rem',
                                                    color: 'var(--text-primary)',
                                                    lineHeight: 1.4
                                                }}>
                                                    {product.name}
                                                </h3>
                                            </Link>
                                            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                                {product.size && <span>{t('size')}: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{product.size}</span></span>}
                                                {product.color && <span>{t('color')}: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{product.color}</span></span>}
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div className="price-tag" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-color)' }}>
                                                {price.toFixed(2)} EGP
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem' }}>
                                        {/* Quantity Controls */}
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            background: 'var(--background-color)',
                                            borderRadius: '12px',
                                            padding: '0.3rem',
                                            border: '1px solid var(--border-color)'
                                        }}>
                                            <button
                                                onClick={() => handleQuantityChange(product._id, item.quantity - 1)}
                                                disabled={updating === product._id || item.quantity <= 1}
                                                className="quantity-btn"
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    border: '1px solid var(--border-color)', /* Explicit border */
                                                    background: 'white', /* Default light mode */
                                                    borderRadius: '8px',
                                                    cursor: 'pointer',
                                                    color: 'var(--text-primary)',
                                                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                <MinusIcon />
                                            </button>
                                            <span style={{ width: '30px', textAlign: 'center', fontWeight: 600, fontSize: '1rem', color: 'var(--text-primary)' }}>
                                                {updating === product._id ? '...' : item.quantity}
                                            </span>
                                            <button
                                                onClick={() => handleQuantityChange(product._id, item.quantity + 1)}
                                                disabled={updating === product._id}
                                                className="quantity-btn"
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    border: '1px solid var(--border-color)',
                                                    background: 'white',
                                                    borderRadius: '8px',
                                                    cursor: 'pointer',
                                                    color: 'var(--text-primary)',
                                                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                <PlusIcon />
                                            </button>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => handleRemove(product._id)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.4rem',
                                                color: '#ef4444',
                                                background: 'rgba(239, 68, 68, 0.08)',
                                                border: 'none',
                                                padding: '0.5rem 0.8rem',
                                                borderRadius: '8px',
                                                fontSize: '0.9rem',
                                                fontWeight: 500,
                                                cursor: 'pointer',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.08)'}
                                        >
                                            <TrashIcon />
                                            {t('remove') || 'Remove'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Order Summary Column */}
                <div style={{ position: 'sticky', top: '2rem' }}>
                    <div className="shiny-summary" style={{
                        background: 'linear-gradient(145deg, rgba(255,255,255,0.9), rgba(255,255,255,0.5))', /* Will be overridden by shiny-summary in dark mode */
                        backdropFilter: 'blur(20px)',
                        borderRadius: '24px',
                        padding: '2rem',
                        border: '1px solid var(--border-color)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                    }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                            {t('orderSummary') || 'Order Summary'}
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                                <span>{t('subtotal') || 'Subtotal'}</span>
                                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{cartTotal.toFixed(2)} EGP</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                                <span>{t('shipping') || 'Shipping Estimate'}</span>
                                <span style={{ color: '#10b981', fontWeight: 600 }}>{t('free') || 'Free'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                                <span>{t('tax') || 'Tax'}</span>
                                <span style={{ color: '#10b981', fontWeight: 600 }}>{t('included') || 'Included'}</span>
                            </div>
                        </div>

                        <div style={{
                            borderTop: '2px dashed var(--border-color)',
                            paddingTop: '1.5rem',
                            marginTop: '0.5rem',
                            marginBottom: '2rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <span style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{t('total') || 'Order Total'}</span>
                            <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary-color)' }}>{cartTotal.toFixed(2)} <span style={{ fontSize: '1rem', fontWeight: 600 }}>EGP</span></span>
                        </div>

                        <Button
                            onClick={() => navigate('/checkout')}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                fontSize: '1.1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.8rem',
                                borderRadius: '14px',
                                boxShadow: '0 10px 20px rgba(99, 102, 241, 0.25)',
                                transition: 'transform 0.2s, box-shadow 0.2s'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 15px 25px rgba(99, 102, 241, 0.35)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 10px 20px rgba(99, 102, 241, 0.25)';
                            }}
                        >
                            <CheckoutIcon />
                            {t('proceedToCheckout') || 'Checkout Now'}
                        </Button>

                        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                                🔐 {t('secureCheckout') || 'Secure Checkout Guaranteed'}
                            </p>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', opacity: 0.6 }}>
                                {/* Payment Icons placeholders */}
                                <div style={{ width: '30px', height: '20px', background: '#e2e8f0', borderRadius: '4px' }}></div>
                                <div style={{ width: '30px', height: '20px', background: '#e2e8f0', borderRadius: '4px' }}></div>
                                <div style={{ width: '30px', height: '20px', background: '#e2e8f0', borderRadius: '4px' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Responsive Styles Injection */}
            <style>
                {`
                    @media (max-width: 900px) {
                        .cart-grid {
                            grid-template-columns: 1fr !important;
                        }
                    }
                    
                    @media (max-width: 600px) {
                        /* Prevent horizontal overflow */
                        body {
                            overflow-x: hidden;
                        }

                        .container {
                            width: 95% !important;
                        }
                        
                        .cart-grid {
                            gap: 1.25rem !important;
                        }

                        /* Compact Cart Items */
                        .shiny-card {
                            padding: 1rem !important;
                            gap: 0.8rem !important;
                            border-radius: 12px !important;
                        }
                        
                        /* Reduce Image Size */
                        .shiny-card > a {
                            width: 80px !important;
                            height: 80px !important;
                            flex: 0 0 80px !important;
                        }
                        
                        /* Typography Adjustments */
                        .shiny-card h3 {
                            font-size: 1rem !important;
                            margin-bottom: 0.25rem !important;
                        }
                        
                        .shiny-card .price-tag {
                            font-size: 1.1rem !important;
                        }

                        /* Compact Quantity Controls */
                        .quantity-btn {
                            width: 26px !important;
                            height: 26px !important;
                        }

                        /* Compact Order Summary */
                        .shiny-summary {
                            padding: 1.25rem !important;
                            border-radius: 18px !important;
                        }
                        
                        .shiny-summary h2 {
                            font-size: 1.3rem !important;
                            margin-bottom: 1rem !important;
                        }
                    }
                `}
            </style>
        </div>
    );
};

export default Cart;
