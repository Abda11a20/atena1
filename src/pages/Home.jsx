import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

// Category color palette for visual variety
const categoryColors = [
    { bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', icon: '👗' },
    { bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', icon: '👠' },
    { bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', icon: '👜' },
    { bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', icon: '💍' },
    { bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', icon: '👒' },
    { bg: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', icon: '🧣' },
    { bg: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', icon: '👓' },
    { bg: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', icon: '🎀' },
];

// Icons
const CartIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
);

const EyeIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const Home = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState({});
    const [visibleProducts, setVisibleProducts] = useState(10);
    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            const productsRes = await api.get('/products/');
            setProducts(productsRes.data.data || productsRes.data.products || productsRes.data || []);

            const categoriesRes = await api.get('/category/?size=50');
            setCategories(categoriesRes.data.data || categoriesRes.data.categories || categoriesRes.data || []);

            const couponsRes = await api.get('/coupon/');
            const allCoupons = couponsRes.data.data || couponsRes.data.coupons || couponsRes.data || [];
            const activeCoupons = allCoupons.filter(coupon => {
                const now = new Date();
                return new Date(coupon.fromDate) <= now && now <= new Date(coupon.toDate);
            });
            setCoupons(activeCoupons);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    };

    const getProductImage = (product) => {
        if (product.Images && product.Images.length > 0 && product.Images[0].secure_url) {
            return product.Images[0].secure_url;
        }
        return 'https://placehold.co/400x300?text=No+Image';
    };

    const getDiscountedProducts = () => {
        return products.filter(p => p.discount > 0);
    };

    const getProductCountForCategory = (categoryId) => {
        return products.filter(p => {
            const productCategoryId = typeof p.categoryId === 'object' ? p.categoryId?._id : p.categoryId;
            const productCategory = typeof p.category === 'object' ? p.category?._id : p.category;
            return productCategoryId === categoryId || productCategory === categoryId;
        }).length;
    };

    const handleAddToCart = async (productId) => {
        if (!user) {
            navigate('/login');
            return;
        }
        setAddingToCart(prev => ({ ...prev, [productId]: true }));
        try {
            await addToCart(productId, 1);
        } catch (error) {
            console.error("Failed to add to cart", error);
        } finally {
            setAddingToCart(prev => ({ ...prev, [productId]: false }));
        }
    };

    if (loading) {
        return (
            <div className="container" style={{ padding: '2rem 0' }}>
                <Loading text={t('loadingProducts') || 'Loading products...'} />
            </div>
        );
    }

    // Product Card Component
    const ProductCard = ({ product }) => (
        <Card style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            transition: 'transform 0.2s, box-shadow 0.2s',
            overflow: 'hidden',
            padding: 0
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
            }}
        >
            {/* Image */}
            <div style={{ height: '200px', background: '#f1f5f9', overflow: 'hidden', position: 'relative' }}>
                <img
                    src={getProductImage(product)}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                    onError={(e) => {
                        e.target.src = 'https://placehold.co/400x300?text=No+Image';
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />
                {product.discount > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: 'linear-gradient(135deg, #ff4757, #ff6b7a)',
                        color: 'white',
                        padding: '0.3rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        boxShadow: '0 2px 8px rgba(255,71,87,0.4)'
                    }}>
                        -{product.discount}%
                    </span>
                )}
            </div>

            {/* Content */}
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                {/* Name */}
                <h3 style={{
                    marginBottom: '0.5rem',
                    textTransform: 'capitalize',
                    fontSize: '1rem',
                    fontWeight: 600,
                    lineHeight: 1.3,
                    height: '2.6em',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                }}>
                    {product.name}
                </h3>

                {/* Price */}
                <div style={{ marginBottom: '1rem' }}>
                    {product.discount > 0 ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary-color)' }}>
                                {product.finalPrice} EGP
                            </span>
                            <span style={{ textDecoration: 'line-through', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                {product.price} EGP
                            </span>
                        </div>
                    ) : (
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--primary-color)' }}>
                            {product.price} EGP
                        </span>
                    )}
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                    <Button
                        onClick={() => handleAddToCart(product._id)}
                        loading={addingToCart[product._id]}
                        style={{
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.4rem',
                            padding: '0.6rem'
                        }}
                    >
                        <CartIcon />
                        {t('addToCart') || 'Add'}
                    </Button>
                    <Link to={`/product/${product._id}`} style={{ flex: 1 }}>
                        <Button
                            variant="outline"
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.4rem',
                                padding: '0.6rem'
                            }}
                        >
                            <EyeIcon />
                            {t('details') || 'View'}
                        </Button>
                    </Link>
                </div>
            </div>
        </Card>
    );

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            {/* Hero Section */}
            <section style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{
                    fontSize: '2.5rem',
                    marginBottom: '1rem',
                    background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    {t('discoverTrends') || 'Discover Latest Trends'}
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
                    {t('premiumCollection') || 'Premium collection for your lifestyle'}
                </p>
            </section>

            {/* Categories Section */}
            {categories.length > 0 && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        🏷️ {t('shopByCategory') || 'Shop by Category'}
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                        gap: '1rem'
                    }}>
                        {categories.map((category, index) => {
                            const colorScheme = categoryColors[index % categoryColors.length];
                            const productCount = getProductCountForCategory(category._id);
                            return (
                                <Link
                                    key={category._id}
                                    to={`/category/${category._id}`}
                                    style={{ textDecoration: 'none' }}
                                >
                                    <div style={{
                                        background: colorScheme.bg,
                                        borderRadius: '16px',
                                        padding: '1.5rem 1rem',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        transition: 'transform 0.3s, box-shadow 0.3s',
                                        minHeight: '140px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                                            e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.2)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                                        }}
                                    >
                                        <div style={{
                                            position: 'absolute',
                                            top: '-15px',
                                            right: '-15px',
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: 'rgba(255,255,255,0.15)'
                                        }}></div>

                                        <span style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                                            {colorScheme.icon}
                                        </span>
                                        <span style={{
                                            color: 'white',
                                            fontWeight: 600,
                                            fontSize: '0.95rem',
                                            textTransform: 'capitalize'
                                        }}>
                                            {category.name}
                                        </span>
                                        <span style={{
                                            color: 'rgba(255,255,255,0.8)',
                                            fontSize: '0.8rem',
                                            marginTop: '0.35rem',
                                            background: 'rgba(255,255,255,0.2)',
                                            padding: '0.15rem 0.6rem',
                                            borderRadius: '15px'
                                        }}>
                                            {productCount} {t('products') || 'products'}
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )}

            {/* Active Coupons Section */}
            {coupons.length > 0 && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        🎁 {t('exclusiveDeals') || 'Exclusive Deals & Coupons'}
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {coupons.map((coupon) => (
                            <div
                                key={coupon._id}
                                style={{
                                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                                    borderRadius: '16px',
                                    padding: '1.5rem',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                <div style={{
                                    position: 'absolute',
                                    top: '-25px',
                                    right: '-25px',
                                    width: '100px',
                                    height: '100px',
                                    borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.05)'
                                }}></div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                                    <div style={{
                                        background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
                                        padding: '0.6rem 1.25rem',
                                        borderRadius: '25px',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        <span style={{ fontSize: '1.1rem' }}>🎫</span>
                                        <span style={{
                                            color: 'white',
                                            fontWeight: 'bold',
                                            fontFamily: 'monospace',
                                            fontSize: '1rem',
                                            letterSpacing: '2px'
                                        }}>
                                            {coupon.code}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                        <span style={{ fontSize: '1.3rem' }}>🔥</span>
                                        <span style={{ color: '#ffd700', fontWeight: 'bold', fontSize: '1.4rem' }}>
                                            {coupon.discountAmount}{coupon.discountType === 'percentage' ? '%' : ' EGP'}
                                        </span>
                                        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', marginLeft: '0.25rem' }}>
                                            {t('off') || 'OFF'}
                                        </span>
                                    </div>
                                </div>

                                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                                    ⏰ {t('validUntil') || 'Valid until'}: <span style={{ color: '#4ade80' }}>{new Date(coupon.toDate).toLocaleDateString()}</span>
                                </p>

                                {getDiscountedProducts().length > 0 && (
                                    <div style={{
                                        display: 'flex',
                                        gap: '0.75rem',
                                        overflowX: 'auto',
                                        paddingBottom: '0.5rem'
                                    }}>
                                        {getDiscountedProducts().slice(0, 5).map((product) => (
                                            <Link
                                                key={product._id}
                                                to={`/product/${product._id}`}
                                                style={{ textDecoration: 'none', flexShrink: 0 }}
                                            >
                                                <div style={{
                                                    width: '130px',
                                                    background: 'rgba(255,255,255,0.08)',
                                                    borderRadius: '10px',
                                                    overflow: 'hidden',
                                                    transition: 'transform 0.2s'
                                                }}
                                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                                >
                                                    <div style={{ position: 'relative' }}>
                                                        <img
                                                            src={getProductImage(product)}
                                                            alt={product.name}
                                                            style={{ width: '100%', height: '90px', objectFit: 'cover' }}
                                                            onError={(e) => {
                                                                e.target.src = 'https://placehold.co/130x90?text=No';
                                                            }}
                                                        />
                                                        <span style={{
                                                            position: 'absolute',
                                                            top: '5px',
                                                            right: '5px',
                                                            background: '#ff4757',
                                                            color: 'white',
                                                            padding: '0.1rem 0.4rem',
                                                            borderRadius: '10px',
                                                            fontSize: '0.65rem',
                                                            fontWeight: 'bold'
                                                        }}>
                                                            -{product.discount}%
                                                        </span>
                                                    </div>
                                                    <div style={{ padding: '0.5rem' }}>
                                                        <p style={{
                                                            color: 'white',
                                                            fontSize: '0.75rem',
                                                            whiteSpace: 'nowrap',
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis'
                                                        }}>
                                                            {product.name}
                                                        </p>
                                                        <span style={{ color: '#4ade80', fontWeight: 'bold', fontSize: '0.8rem' }}>
                                                            {product.finalPrice} EGP
                                                        </span>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* All Products Section */}
            <section>
                <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    📦 {t('allProducts') || 'All Products'}
                </h2>

                {products.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {t('noProducts') || 'No products available'}
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
                            {products.slice(0, visibleProducts).map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>

                        {/* Load More Button */}
                        {visibleProducts < products.length && (
                            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                                <Button
                                    onClick={() => setVisibleProducts(prev => prev + ITEMS_PER_PAGE)}
                                    style={{
                                        padding: '0.75rem 2rem',
                                        background: 'var(--primary-color)',
                                        borderRadius: '25px'
                                    }}
                                >
                                    {t('loadMore') || 'Load More'} ({products.length - visibleProducts} {t('remaining') || 'remaining'})
                                </Button>
                            </div>
                        )}

                        {/* Showing count */}
                        <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            {t('showing') || 'Showing'} {Math.min(visibleProducts, products.length)} {t('of') || 'of'} {products.length} {t('products') || 'products'}
                        </div>
                    </>
                )}
            </section>
        </div>
    );
};

export default Home;
