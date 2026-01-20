import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Icons
const CartIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
);

const TrashIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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

const TruckIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13"></rect>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
        <circle cx="5.5" cy="18.5" r="2.5"></circle>
        <circle cx="18.5" cy="18.5" r="2.5"></circle>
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
            alert(error.response?.data?.message || 'Failed to update quantity');
        } finally {
            setUpdating(null);
        }
    };

    const handleRemove = async (productId) => {
        try {
            await removeFromCart(productId);
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to remove item');
        }
    };

    if (!user) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}><CartIcon /></div>
                <h2>{t('pleaseLogin') || 'Please login to view your cart'}</h2>
                <Link to="/login">
                    <Button style={{ marginTop: '1rem' }}>{t('login') || 'Login'}</Button>
                </Link>
            </div>
        );
    }

    if (loading) {
        return <div className="container"><Loading text={t('loading') || 'Loading cart...'} /></div>;
    }

    if (!cartItems || cartItems.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}><CartIcon /></div>
                <h2 style={{ marginBottom: '0.5rem' }}>{t('cartEmpty') || 'Your cart is empty'}</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    {t('startShopping') || 'Start shopping to add items to your cart'}
                </p>
                <Link to="/">
                    <Button style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ShoppingBagIcon />
                        {t('browseProducts') || 'Browse Products'}
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <span style={{ color: 'var(--primary-color)' }}><ShoppingBagIcon /></span>
                <h1 style={{ margin: 0 }}>{t('cart') || 'Shopping Cart'}</h1>
                <span style={{
                    background: 'var(--primary-color)',
                    color: 'white',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: 600
                }}>
                    {cartItems.length} {t('items') || 'items'}
                </span>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 320px', gap: '1.5rem', alignItems: 'start' }}>
                {/* Cart Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {cartItems.map((item) => {
                        const product = item.productId;
                        if (!product) return null;

                        const image = product.Images?.[0]?.secure_url || 'https://placehold.co/100?text=No+Img';
                        const price = parseFloat(product.finalPrice || product.price) || 0;
                        const itemTotal = price * (item.quantity || 1);

                        return (
                            <Card key={product._id} style={{
                                padding: '1rem',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div className="flex" style={{ gap: '1rem', alignItems: 'center' }}>
                                    {/* Image */}
                                    <Link to={`/product/${product._id}`} style={{
                                        width: '90px',
                                        height: '90px',
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                        flexShrink: 0,
                                        background: '#f1f5f9'
                                    }}>
                                        <img
                                            src={image}
                                            alt={product.name}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = 'https://placehold.co/90x90?text=No+Img';
                                            }}
                                        />
                                    </Link>

                                    {/* Details */}
                                    <div style={{ flexGrow: 1, minWidth: 0 }}>
                                        <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                            <h3 style={{
                                                fontSize: '1rem',
                                                marginBottom: '0.4rem',
                                                textTransform: 'capitalize',
                                                fontWeight: 600,
                                                color: 'var(--text-primary)'
                                            }}>
                                                {product.name}
                                            </h3>
                                        </Link>

                                        {/* Delivery Date */}
                                        <div style={{ fontSize: '0.85rem', marginBottom: '0.3rem', color: 'var(--text-secondary)' }}>
                                            <span style={{ color: 'var(--success-color)', fontWeight: 500 }}>FREE delivery</span>{' '}
                                            {new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' })}
                                        </div>

                                        {/* Size & Color */}
                                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                            {product.size && (
                                                <span>Size: <strong style={{ color: 'var(--text-primary)' }}>{product.size}</strong></span>
                                            )}
                                            {product.color && (
                                                <span>Color: <strong style={{ color: 'var(--text-primary)' }}>{product.color}</strong></span>
                                            )}
                                        </div>

                                        {/* Price */}
                                        <div style={{ color: 'var(--primary-color)', fontWeight: 600, fontSize: '1rem', marginBottom: '0.5rem' }}>
                                            {price.toFixed(2)} EGP
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center" style={{ gap: '0.5rem' }}>
                                            <button
                                                onClick={() => handleQuantityChange(product._id, item.quantity - 1)}
                                                disabled={updating === product._id || item.quantity <= 1}
                                                style={{
                                                    width: '30px',
                                                    height: '30px',
                                                    border: '1px solid var(--border-color)',
                                                    borderRadius: '8px',
                                                    background: 'var(--surface-color)',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                <MinusIcon />
                                            </button>
                                            <span style={{
                                                minWidth: '36px',
                                                textAlign: 'center',
                                                fontWeight: 'bold',
                                                fontSize: '1rem'
                                            }}>
                                                {updating === product._id ? '...' : item.quantity}
                                            </span>
                                            <button
                                                onClick={() => handleQuantityChange(product._id, item.quantity + 1)}
                                                disabled={updating === product._id}
                                                style={{
                                                    width: '30px',
                                                    height: '30px',
                                                    border: '1px solid var(--border-color)',
                                                    borderRadius: '8px',
                                                    background: 'var(--surface-color)',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    transition: 'all 0.2s'
                                                }}
                                            >
                                                <PlusIcon />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Price & Remove */}
                                    <div style={{ textAlign: 'right', minWidth: '90px' }}>
                                        <div style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                                            {itemTotal.toFixed(2)} EGP
                                        </div>
                                        <button
                                            onClick={() => handleRemove(product._id)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.3rem',
                                                color: 'var(--error-color)',
                                                background: 'rgba(239, 68, 68, 0.1)',
                                                border: 'none',
                                                cursor: 'pointer',
                                                fontSize: '0.85rem',
                                                padding: '0.4rem 0.6rem',
                                                borderRadius: '6px',
                                                transition: 'background 0.2s'
                                            }}
                                        >
                                            <TrashIcon />
                                            {t('remove') || 'Remove'}
                                        </button>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>

                {/* Order Summary */}
                <Card style={{
                    position: 'sticky',
                    top: '80px',
                    background: 'linear-gradient(135deg, var(--surface-color) 0%, var(--background-color) 100%)',
                    border: '1px solid var(--border-color)'
                }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                        📋 {t('orderSummary') || 'Order Summary'}
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)' }}>{t('subtotal') || 'Subtotal'}</span>
                            <span>{cartTotal.toFixed(2)} EGP</span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                <TruckIcon /> {t('shipping') || 'Shipping'}
                            </span>
                            <span style={{ color: 'var(--success-color)', fontWeight: 500 }}>{t('free') || 'Free'}</span>
                        </div>
                        <hr style={{ border: 'none', borderTop: '1px dashed var(--border-color)', margin: '0.5rem 0' }} />
                        <div className="flex justify-between" style={{ fontSize: '1.15rem', fontWeight: 'bold' }}>
                            <span>{t('total') || 'Total'}</span>
                            <span style={{ color: 'var(--primary-color)' }}>{cartTotal.toFixed(2)} EGP</span>
                        </div>
                    </div>

                    <Button
                        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                        onClick={() => navigate('/checkout')}
                    >
                        <CheckoutIcon />
                        {t('proceedToCheckout') || 'Proceed to Checkout'}
                    </Button>

                    <Link to="/" style={{
                        display: 'block',
                        textAlign: 'center',
                        marginTop: '1rem',
                        color: 'var(--primary-color)',
                        fontSize: '0.9rem'
                    }}>
                        {t('continueShopping') || 'Continue Shopping'}
                    </Link>
                </Card>
            </div>
        </div>
    );
};

export default Cart;
