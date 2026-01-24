import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

// Icons
const StarIcon = ({ filled }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#fbbf24" : "none"} stroke="#fbbf24" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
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

const ShieldIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
);

const RefreshIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10"></polyline>
        <polyline points="1 20 1 14 7 14"></polyline>
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </svg>
);

const CartIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
);

const XIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const ProductDetails = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [suggestedProducts, setSuggestedProducts] = useState([]);
    const [coupons, setCoupons] = useState([]);
    const [reviews, setReviews] = useState([]);
    const { addToCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const { i18n } = useTranslation(); // Destructure i18n to access language

    // Calculate delivery date (4 days from now)
    const deliveryDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000);
    const formattedDeliveryDate = deliveryDate.toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' });

    useEffect(() => {
        fetchProduct();
        fetchCoupons();
        fetchReviews();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const { data } = await api.get(`/products/${id}`);
            const productData = data.data || data.product || data;
            setProduct(productData);

            const allProductsRes = await api.get('/products/');
            const allProducts = allProductsRes.data.data || allProductsRes.data.products || allProductsRes.data || [];

            const categoryId = typeof productData.categoryId === 'object' ? productData.categoryId?._id : productData.categoryId;
            const related = allProducts.filter(p => {
                const pCategoryId = typeof p.categoryId === 'object' ? p.categoryId?._id : p.categoryId;
                return p._id !== id && pCategoryId === categoryId;
            }).slice(0, 8);
            setRelatedProducts(related);

            const suggested = allProducts.filter(p => p._id !== id && !related.find(r => r._id === p._id)).slice(0, 4);
            setSuggestedProducts(suggested);
        } catch (error) {
            console.error("Failed to fetch product", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCoupons = async () => {
        try {
            const { data } = await api.get('/coupon/');
            const allCoupons = data.data || data.coupons || data || [];
            const activeCoupons = allCoupons.filter(c => {
                const now = new Date();
                return new Date(c.fromDate) <= now && now <= new Date(c.toDate);
            });
            setCoupons(activeCoupons.slice(0, 3));
        } catch (error) {
            console.error("Failed to fetch coupons", error);
        }
    };

    const fetchReviews = async () => {
        try {
            const { data } = await api.get(`/review/${id}`);
            setReviews(data.data || data.reviews || data || []);
        } catch (error) {
            console.error("Failed to fetch reviews", error);
        }
    };

    const avgRating = reviews.length > 0
        ? (reviews.reduce((sum, r) => sum + r.rate, 0) / reviews.length).toFixed(1)
        : 0;
    const reviewCount = reviews.length;

    const handleAddToCart = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setAdding(true);
        try {
            await addToCart(id, quantity);
        } catch (error) {
            alert(t('failedToAddCart') || 'Failed to add to cart');
        } finally {
            setAdding(false);
        }
    };

    const handleBuyNow = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setAdding(true);
        try {
            await addToCart(id, quantity);
            navigate('/checkout');
        } catch (error) {
            alert(t('failedToAddCart') || 'Failed to add to cart');
        } finally {
            setAdding(false);
        }
    };

    const getProductImage = (p) => {
        if (p.Images && p.Images.length > 0 && p.Images[0].secure_url) {
            return p.Images[0].secure_url;
        }
        return 'https://placehold.co/200x200?text=No+Image';
    };

    const allSizes = ['S', 'M', 'L', 'XL', '2XL', '3XL'];

    if (loading) return <div className="container"><Loading text={t('loading') || 'Loading...'} /></div>;
    if (!product) return <div className="container" style={{ padding: '2rem' }}>{t('productNotFound') || 'Product not found'}</div>;

    const mainImage = product.Images?.[0]?.secure_url || product.imageCover || 'https://placehold.co/400x500?text=No+Image';

    return (
        <div style={{ background: 'var(--background-color)' }}>
            <div className="container" style={{ padding: '1.5rem 0' }}>
                {/* Breadcrumb */}
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    <Link to="/" style={{ color: 'var(--text-secondary)' }}>{t('home') || 'Home'}</Link>
                    {' › '}
                    <Link to="/" style={{ color: 'var(--text-secondary)' }}>{t('products') || 'Products'}</Link>
                    {' › '}
                    <span style={{ color: 'var(--text-primary)' }}>{product.name}</span>
                </div>

                {/* Main Product Section - 3 Column Layout */}
                <div className="product-details-layout" style={{ display: 'grid', gridTemplateColumns: '320px 1fr 280px', gap: '1.5rem', marginBottom: '3rem' }}>

                    {/* Left - Product Image */}
                    <div>
                        <Card style={{ padding: '0', overflow: 'hidden', position: 'sticky', top: '80px' }}>
                            <div style={{
                                height: '400px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: '#f8f9fa'
                            }}>
                                <img
                                    src={mainImage}
                                    alt={product.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>
                        </Card>
                    </div>

                    {/* Center - Product Info */}
                    <div>
                        {/* Title */}
                        <h1 style={{ fontSize: '1.4rem', fontWeight: 500, marginBottom: '0.5rem', lineHeight: 1.3, textTransform: 'capitalize' }}>
                            {product.name}
                        </h1>

                        {/* Rating - Dynamic */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            {reviewCount > 0 ? (
                                <>
                                    <span style={{ color: 'var(--primary-color)', fontWeight: 500 }}>{avgRating}</span>
                                    <div style={{ display: 'flex' }}>
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <StarIcon key={i} filled={i <= Math.round(Number(avgRating))} />
                                        ))}
                                    </div>
                                    <span style={{ color: 'var(--primary-color)', fontSize: '0.9rem' }}>({reviewCount})</span>
                                </>
                            ) : (
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{t('noReviewsYet') || 'No reviews yet'}</span>
                            )}
                        </div>

                        {/* Price */}
                        <div style={{ paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.75rem' }}>
                            {product.discount > 0 ? (
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                                        <span style={{ color: '#cc0c39', fontSize: '1rem' }}>-{product.discount}%</span>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 500 }}>
                                            <sup style={{ fontSize: '0.8rem' }}>EGP</sup>{product.finalPrice} EGP
                                        </span>
                                    </div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                        Was: <span style={{ textDecoration: 'line-through' }}>EGP {product.price} EGP</span>
                                    </div>
                                </div>
                            ) : (
                                <span style={{ fontSize: '1.5rem', fontWeight: 500 }}>
                                    <sup style={{ fontSize: '0.8rem' }}>EGP</sup>{product.price} EGP
                                </span>
                            )}
                            <div style={{ color: 'var(--success-color)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                ✓ FREE Returns
                            </div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                                All prices include VAT
                            </div>
                        </div>

                        {/* Coupons */}
                        {coupons.length > 0 && (
                            <div style={{ marginBottom: '1rem' }}>
                                {coupons.map((coupon) => (
                                    <div key={coupon._id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        marginBottom: '0.4rem',
                                        fontSize: '0.85rem'
                                    }}>
                                        <span style={{
                                            background: '#cc0c39',
                                            color: 'white',
                                            padding: '0.1rem 0.4rem',
                                            borderRadius: '4px',
                                            fontSize: '0.7rem',
                                            fontWeight: 600
                                        }}>
                                            {coupon.discountAmount}{coupon.discountType === 'percentage' ? '%' : ' EGP'}
                                        </span>
                                        <span>Enter code <strong>{coupon.code}</strong> at checkout.</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Feature Icons */}
                        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                            <div style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                <TruckIcon />
                                <div>{t('freeDelivery') || 'Free Delivery'}</div>
                            </div>
                            <div style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                <RefreshIcon />
                                <div>{t('freeReturns') || 'Free Returns'}</div>
                            </div>
                            <div style={{ textAlign: 'center', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                <ShieldIcon />
                                <div>{t('securePayment') || 'Secure Payment'}</div>
                            </div>
                        </div>

                        {/* Size Options */}
                        {product.size && (
                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ fontWeight: 500, marginBottom: '0.4rem', fontSize: '0.9rem' }}>Size: <span style={{ fontWeight: 400 }}>{product.size}</span></div>
                                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                    {allSizes.map(size => {
                                        const isAvailable = product.size.toUpperCase().includes(size) || product.size === size;
                                        return (
                                            <button
                                                key={size}
                                                disabled={!isAvailable}
                                                style={{
                                                    padding: '0.4rem 0.8rem',
                                                    border: isAvailable
                                                        ? (product.size === size ? '2px solid var(--primary-color)' : '1px solid var(--border-color)')
                                                        : '1px solid #ddd',
                                                    borderRadius: '6px',
                                                    background: isAvailable ? 'transparent' : '#f5f5f5',
                                                    cursor: isAvailable ? 'pointer' : 'not-allowed',
                                                    fontWeight: product.size === size ? 600 : 400,
                                                    color: isAvailable ? 'var(--text-primary)' : '#bbb',
                                                    position: 'relative',
                                                    opacity: isAvailable ? 1 : 0.6,
                                                    fontSize: '0.85rem'
                                                }}
                                            >
                                                {size}
                                                {!isAvailable && (
                                                    <span style={{
                                                        position: 'absolute',
                                                        top: '50%',
                                                        left: '50%',
                                                        transform: 'translate(-50%, -50%)',
                                                        color: '#cc0c39'
                                                    }}>
                                                        <XIcon />
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Color */}
                        {product.color && (
                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>Color: <span style={{ fontWeight: 400 }}>{product.color}</span></div>
                            </div>
                        )}

                        {/* Product Details Grid */}
                        <div style={{ marginBottom: '1rem' }}>
                            <h3 style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '1rem' }}>Product Details</h3>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: '1px',
                                background: 'var(--border-color)',
                                borderRadius: '10px',
                                overflow: 'hidden',
                                border: '1px solid var(--border-color)'
                            }}>
                                {product.size && (
                                    <div style={{ background: 'var(--surface-color)', padding: '0.75rem' }}>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.2rem' }}>📏 {t('size') || 'Size'}</div>
                                        <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{product.size}</div>
                                    </div>
                                )}
                                {product.color && (
                                    <div style={{ background: 'var(--surface-color)', padding: '0.75rem' }}>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.2rem' }}>🎨 {t('color') || 'Color'}</div>
                                        <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{product.color}</div>
                                    </div>
                                )}
                                <div style={{ background: 'var(--surface-color)', padding: '0.75rem' }}>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.2rem' }}>📦 {t('productStock') || 'Stock'}</div>
                                    <div style={{ fontWeight: 500, fontSize: '0.9rem', color: product.quantity > 0 ? 'var(--success-color)' : 'var(--error-color)' }}>
                                        {product.quantity > 0 ? `${product.quantity} ${t('available') || 'available'}` : t('outOfStock') || 'Out of Stock'}
                                    </div>
                                </div>
                                <div style={{ background: 'var(--surface-color)', padding: '0.75rem' }}>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: '0.2rem' }}>🚚 {t('delivery') || 'Delivery'}</div>
                                    <div style={{ fontWeight: 500, fontSize: '0.9rem', color: 'var(--success-color)' }}>{t('freeDelivery') || 'Free Shipping'}</div>
                                </div>
                            </div>
                        </div>

                        {/* About this item - Redesigned */}
                        <div className="shiny-card" style={{
                            marginTop: '2rem',
                            padding: '1.5rem',
                            borderRadius: '16px',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '-10px',
                                right: '-10px',
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                background: 'var(--primary-color)',
                                opacity: 0.1
                            }}></div>

                            <h3 style={{
                                fontWeight: 700,
                                marginBottom: '1rem',
                                fontSize: '1.2rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                color: 'var(--primary-color)'
                            }}>
                                <span style={{ fontSize: '1.5rem' }}>✨</span> {t('aboutThisItem') || 'About this Item'}
                            </h3>

                            <p style={{
                                color: 'var(--text-primary)',
                                lineHeight: 1.8,
                                fontSize: '1rem',
                                fontWeight: 400
                            }}>
                                {product.description}
                            </p>

                            <div style={{
                                marginTop: '1rem',
                                display: 'flex',
                                gap: '1rem',
                                borderTop: '1px dashed var(--border-color)',
                                paddingTop: '1rem'
                            }}>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--background-color)', padding: '0.2rem 0.6rem', borderRadius: '10px' }}>
                                    SKU: {product._id?.slice(-6).toUpperCase()}
                                </span>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'var(--background-color)', padding: '0.2rem 0.6rem', borderRadius: '10px' }}>
                                    Category: {product.category?.name || 'General'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right - Buy Box */}
                    <div>
                        <Card style={{ padding: '1rem', position: 'sticky', top: '80px', border: '1px solid var(--border-color)' }}>
                            {/* Price */}
                            <div style={{ fontSize: '1.4rem', fontWeight: 500, marginBottom: '0.5rem' }}>
                                <sup style={{ fontSize: '0.8rem' }}>EGP</sup>{product.finalPrice || product.price} EGP
                            </div>

                            <div style={{ color: 'var(--success-color)', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
                                ✓ {t('freeReturns') || 'FREE Returns'}
                            </div>

                            {/* Delivery Info */}
                            <div style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                                <span style={{ fontWeight: 500 }}>{t('freeDelivery') || 'FREE delivery'}</span>{' '}
                                <span style={{ fontWeight: 600 }}>{formattedDeliveryDate}</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--primary-color)', marginBottom: '0.75rem' }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></svg>
                                {t('deliveringTo') || 'Delivering to your location'}
                            </div>

                            {/* Stock Status */}
                            <div style={{ fontSize: '1rem', color: product.quantity > 0 ? '#007600' : 'var(--error-color)', fontWeight: 500, marginBottom: '0.75rem' }}>
                                {product.quantity > 0 ? (t('inStock') || 'In Stock') : (t('outOfStock') || 'Out of Stock')}
                            </div>

                            {/* Quantity */}
                            <div style={{ marginBottom: '0.75rem' }}>
                                <label style={{ fontSize: '0.85rem' }}>{t('quantity') || 'Quantity'}: </label>
                                <select
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                    style={{
                                        padding: '0.4rem 0.8rem',
                                        borderRadius: '6px',
                                        border: '1px solid var(--border-color)',
                                        background: '#f0f2f2',
                                        cursor: 'pointer',
                                        fontSize: '0.85rem'
                                    }}
                                >
                                    {[...Array(Math.min(product.quantity || 1, 10))].map((_, i) => (
                                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Add to Cart Button */}
                            <Button
                                onClick={handleAddToCart}
                                loading={adding}
                                disabled={product.quantity === 0}
                                className="btn-primary"
                                style={{
                                    width: '100%',
                                    marginBottom: '0.8rem',
                                    borderRadius: '25px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    padding: '0.8rem',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    border: 'none',
                                    boxShadow: '0 4px 15px rgba(212, 149, 149, 0.3)' // Soft shadow for rose
                                }}
                            >
                                <CartIcon /> {t('addToCart') || 'Add to Cart'}
                            </Button>

                            {/* Buy Now Button */}
                            <Button
                                onClick={handleBuyNow}
                                disabled={product.quantity === 0}
                                className="shiny-card" // Using shiny-card style for outlined/secondary effect logic or just distinct
                                style={{
                                    width: '100%',
                                    borderRadius: '25px',
                                    padding: '0.8rem',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    background: 'transparent',
                                    border: '2px solid var(--primary-color)',
                                    color: 'var(--primary-color)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                {t('buyNow') || 'Buy Now'}
                            </Button>

                            {/* Seller Info */}
                            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--background-color)', borderRadius: '12px', fontSize: '0.85rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{t('fulfilledBy') || 'Fulfilled by'}</span>
                                    <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>Atena</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{t('soldBy') || 'Sold by'}</span>
                                    <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>Atena Store</span>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* About this item - Redesigned & Moved out of the grid or kept in grid? 
                    The grid layout has 3 cols. The middle col (center) ends at line 407. 
                    Wait, I am replacing the Right Side (Buy Box) AND removing related products. 
                    I need to be careful with the lines. 
                    
                    The Replacement below targets the Buy Box end AND unrelated products rendering. 
                    Wait, "About this item" was in the CENTER column (line 401). 
                    I should target that separately or check if I can do it all in one replace.
                    The Replace block starts from "Add to Cart" (line 459 in orig) to end of Related Products (line 553).
                    
                    Ah, "About this item" is lines 401-406. That is BEFORE the Buy Box.
                    
                    Let's splits this into 2 edits. 
                    Edit 1: "About this item" in Center Column.
                    Edit 2: Buy Box Buttons & Remove Related Products.
                    
                    This call is for Edit 2 (Buttons & Remove Related).
                */}


                {/* Suggested Products Section */}
                {suggestedProducts.length > 0 && (
                    <div style={{ marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1rem' }}>
                            🔥 {t('youMightAlsoLike') || 'You might also like'}
                        </h2>
                        <div className="suggested-products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                            {suggestedProducts.map(p => (
                                <Link key={p._id} to={`/product/${p._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                    <Card style={{ padding: 0, overflow: 'hidden', transition: 'transform 0.2s' }}
                                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                    >
                                        <div style={{ height: '180px', background: '#f8f9fa', position: 'relative' }}>
                                            <img src={getProductImage(p)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            {p.discount > 0 && (
                                                <span style={{
                                                    position: 'absolute',
                                                    top: '8px',
                                                    right: '8px',
                                                    background: '#cc0c39',
                                                    color: 'white',
                                                    padding: '0.15rem 0.4rem',
                                                    borderRadius: '10px',
                                                    fontSize: '0.7rem',
                                                    fontWeight: 'bold'
                                                }}>
                                                    -{p.discount}%
                                                </span>
                                            )}
                                        </div>
                                        <div style={{ padding: '0.75rem' }}>
                                            <h3 style={{ fontSize: '0.9rem', marginBottom: '0.4rem', height: '2.4em', overflow: 'hidden', textTransform: 'capitalize' }}>
                                                {p.name}
                                            </h3>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>EGP {p.finalPrice || p.price}</span>
                                                {p.discount > 0 && (
                                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textDecoration: 'line-through' }}>
                                                        EGP {p.price}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Reviews Section */}
                <div style={{ marginTop: '2rem' }}>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1.5rem' }}>{t('customerReviews') || 'Customer Reviews'}</h2>
                    <ReviewsSection productId={id} reviews={reviews} fetchReviews={fetchReviews} />
                </div>
            </div>
        </div>
    );
};

// Reviews Component
const ReviewsSection = ({ productId, reviews, fetchReviews }) => {
    const { t, i18n } = useTranslation();
    const { user } = useAuth();
    const [newReview, setNewReview] = useState({ comment: '', rate: 5 });
    const [submitting, setSubmitting] = useState(false);

    const handleDelete = async (reviewId) => {
        if (!window.confirm(t('confirmDelete') || "Are you sure?")) return;
        try {
            await api.delete(`/review/${productId}/${reviewId}`);
            fetchReviews();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete review");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post(`/review/add/${productId}`, newReview);
            setNewReview({ comment: '', rate: 5 });
            fetchReviews();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to add review');
        } finally {
            setSubmitting(false);
        }
    };

    const getUserName = (review) => {
        if (review.user?.firstName || review.user?.lastName) {
            return `${review.user.firstName || ''} ${review.user.lastName || ''}`.trim();
        }
        return review.user?.name || t('anonymous') || 'User';
    };

    const ratingCounts = [5, 4, 3, 2, 1].map(star => ({
        star,
        count: reviews.filter(r => r.rate === star).length,
        percentage: reviews.length ? (reviews.filter(r => r.rate === star).length / reviews.length) * 100 : 0
    }));

    const avgRating = reviews.length ? (reviews.reduce((sum, r) => sum + r.rate, 0) / reviews.length).toFixed(1) : '0.0';

    return (
        <div className="reviews-layout" style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
            {/* Left - Rating Summary */}
            <div>
                <h3 style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '1rem' }}>{t('customerReviews') || 'Customer Reviews'}</h3>
                {reviews.length > 0 ? (
                    <>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                            <div style={{ display: 'flex' }}>
                                {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} filled={i <= Math.round(Number(avgRating))} />)}
                            </div>
                            <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{avgRating} {t('outOf5') || 'out of 5'}</span>
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                            {reviews.length} {t('globalRatings') || 'global ratings'}
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            {ratingCounts.map(({ star, percentage }) => (
                                <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                                    <span style={{ minWidth: '35px', fontSize: '0.8rem', color: 'var(--primary-color)' }}>{star} star</span>
                                    <div style={{ flexGrow: 1, height: '14px', background: '#e0e0e0', borderRadius: '4px', overflow: 'hidden' }}>
                                        <div style={{ width: `${percentage}%`, height: '100%', background: '#ffa41c' }}></div>
                                    </div>
                                    <span style={{ minWidth: '30px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{Math.round(percentage)}%</span>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                        {t('noReviewsYet') || 'No reviews yet. Be the first!'}
                    </div>
                )}
            </div>

            {/* Right - Reviews List */}
            <div>
                {reviews.length === 0 ? (
                    <Card style={{ textAlign: 'center', padding: '1.5rem' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>{t('noReviewsYet') || 'No reviews yet. Be the first!'}</p>
                    </Card>
                ) : (
                    <div style={{ marginBottom: '1.5rem' }}>
                        {reviews.map(review => (
                            <div key={review._id} style={{ paddingBottom: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
                                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, #d49595, #b87b7b)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.75rem', fontWeight: 600 }}>
                                        {getUserName(review).charAt(0).toUpperCase()}
                                    </div>
                                    <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>{getUserName(review)}</span>
                                </div>
                                <div style={{ display: 'flex', marginBottom: '0.3rem' }}>
                                    {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} filled={i <= review.rate} />)}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                                    {new Date(review.createdAt || Date.now()).toLocaleDateString(i18n.language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    {' | '}<span style={{ color: '#c45500' }}>{t('verifiedPurchase') || 'Verified Purchase'}</span>
                                </div>
                                {review.comment && (
                                    <p style={{ color: 'var(--text-primary)', lineHeight: 1.5, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{review.comment}</p>
                                )}
                                {(user && (user._id === review.user?._id || user.role === 'admin')) && (
                                    <button onClick={() => handleDelete(review._id)} style={{ color: 'var(--error-color)', background: 'none', border: 'none', fontSize: '0.75rem', cursor: 'pointer' }}>Delete</button>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {user ? (
                    <Card style={{ maxWidth: '500px', padding: '1rem' }}>
                        <h3 style={{ marginBottom: '0.75rem', fontSize: '1rem' }}>{t('writeReview') || 'Write a Review'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '0.75rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500, fontSize: '0.9rem' }}>Rating</label>
                                <div style={{ display: 'flex', gap: '0.3rem' }}>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <button key={star} type="button" onClick={() => setNewReview({ ...newReview, rate: star })} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                                            <StarIcon filled={star <= newReview.rate} />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div style={{ marginBottom: '0.75rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500, fontSize: '0.9rem' }}>Comment</label>
                                <textarea
                                    value={newReview.comment}
                                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                                    placeholder="What did you like or dislike?"
                                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid var(--border-color)', minHeight: '80px', fontFamily: 'inherit', fontSize: '0.9rem' }}
                                />
                            </div>
                            <Button type="submit" loading={submitting} style={{ fontSize: '0.9rem' }}>Submit Review</Button>
                        </form>
                    </Card>
                ) : (
                    <Card style={{ maxWidth: '500px', textAlign: 'center', padding: '1.5rem' }}>
                        <p style={{ marginBottom: '0.75rem' }}>Please login to write a review</p>
                        <Link to="/login"><Button>Login</Button></Link>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;
