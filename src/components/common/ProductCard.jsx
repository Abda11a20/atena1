import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const ProductCard = ({ product }) => {
    const { t } = useTranslation();
    const { addToCart } = useCart();
    const { user } = useAuth();

    const handleAddToCart = async (e) => {
        e.preventDefault();
        if (!user) {
            // navigate to login logic handled by parent or link
            alert('Please login');
            return;
        }
        await addToCart(product._id || product.id, 1);
    };

    // Helper to calculate discount percentage if not provided
    const getDiscountPercentage = () => {
        if (product.discount) return product.discount;
        // fallback calculation if needed, otherwise 0
        return 0;
    };

    const discount = getDiscountPercentage();

    // Helper to parse price string to number
    const getNumericPrice = (priceVal) => {
        if (typeof priceVal === 'number') return priceVal;
        if (typeof priceVal === 'string') {
            // Remove 'EGP' and commas, then parse
            const match = priceVal.replace(/,/g, '').match(/(\d+(\.\d+)?)/);
            return match ? parseFloat(match[0]) : 0;
        }
        return 0;
    };

    const originalPrice = product.price; // e.g. "200 EGP" or number
    let currentPrice = product.finalPrice || product.price;

    // If finalPrice is missing but we have a discount, calculate it manually
    if (!product.finalPrice && product.discount) {
        const priceNum = getNumericPrice(product.price);
        const discountVal = parseFloat(product.discount);
        let finalNum = priceNum;

        if (product.discountType === 'percentage') {
            finalNum = priceNum - (priceNum * (discountVal / 100));
        } else if (product.discountType === 'fixed_amount') {
            finalNum = priceNum - discountVal;
        } else {
            // Default to consistent behavior or assume fixed if ambiguous? 
            // Based on dataset, newer items use 'percentage'. 
            // If type is missing, treating as fixed amount is safer for small numbers, but risky for large.
            // Let's assume percentage if val > 100? No.
            // Let's fallback to percentage if it looks like one (e.g. <= 100) and fixed if not? 
            // For now, let's treat generic 'discount' as percentage if not specified, 
            // matching the "49% OFF" badge logic implies percentage.
            finalNum = priceNum - (priceNum * (discountVal / 100));
        }

        // Format back to string (assuming EGP)
        // Check if original contained "EGP" or similar to preserve format?
        // Defaulting to "X EGP"
        currentPrice = `${Math.round(finalNum)} EGP`;
    }

    return (
        <div
            className="product-card"
            style={{
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                overflow: 'hidden',
                background: 'var(--surface-color)',
                transition: 'all 0.3s ease',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--border-color)';
            }}
        >
            <Link to={`/product/${product._id || product.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', position: 'relative', overflow: 'hidden' }}>
                <div style={{ height: '240px', overflow: 'hidden', position: 'relative', background: 'var(--background-color)' }}>
                    <img
                        src={product.Images?.[0]?.secure_url || product.image?.secure_url || product.mainImage?.secure_url || 'https://placehold.co/150'}
                        alt={product.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.5s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                        loading="lazy"
                    />
                    {discount > 0 && (
                        <div style={{
                            position: 'absolute',
                            top: '12px',
                            right: '12px',
                            background: '#ef4444',
                            color: 'white',
                            fontSize: '0.75rem',
                            fontWeight: 'bold',
                            padding: '4px 10px',
                            borderRadius: '20px',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                        }}>
                            {discount}% OFF
                        </div>
                    )}
                </div>

                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    {/* Category (optional) */}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
                        Atena Store
                    </span>

                    <h3 style={{
                        margin: 0,
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        lineHeight: 1.4,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        height: '3em'
                    }}>
                        {product.name}
                    </h3>

                    {/* Rating Section - "Star | Avg | (Count)" */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-5.82 3.25L7.38 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                        <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{product.averageRating || '0.0'}</span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>({product.reviewCount || 0})</span>
                    </div>

                    {/* Price Section */}
                    <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-color)' }}>
                                {currentPrice}
                            </span>
                            {discount > 0 && (
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textDecoration: 'line-through' }}>
                                    {originalPrice}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </Link>

            {/* Add to Cart Button */}
            <div style={{ padding: '0 1.25rem 1.25rem' }}>
                <button
                    onClick={handleAddToCart}
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                    {t('addToCart')}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
