import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

// Icons
const ArrowLeftIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
);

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

const CategoryProducts = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [addingToCart, setAddingToCart] = useState({});
    const [visibleProducts, setVisibleProducts] = useState(10);
    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        fetchCategoryProducts();
    }, [id]);

    const fetchCategoryProducts = async () => {
        setLoading(true);
        try {
            const catResponse = await api.get('/category/?size=50');
            const categories = catResponse.data.data || catResponse.data.categories || catResponse.data || [];
            const currentCategory = categories.find(c => c._id === id);
            setCategory(currentCategory);

            const { data } = await api.get('/products/');
            const allProducts = data.data || data.products || data || [];

            const categoryProducts = allProducts.filter(p => {
                const productCategoryId = typeof p.categoryId === 'object' ? p.categoryId?._id : p.categoryId;
                const productCategory = typeof p.category === 'object' ? p.category?._id : p.category;
                return productCategoryId === id || productCategory === id;
            });

            setProducts(categoryProducts);
        } catch (error) {
            console.error("Failed to fetch category products", error);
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

            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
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
            {/* Header */}
            <div style={{ marginBottom: '2rem' }}>
                <Link
                    to="/"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: 'var(--primary-color)',
                        fontWeight: 600,
                        marginBottom: '1rem',
                        textDecoration: 'none'
                    }}
                >
                    <ArrowLeftIcon />
                    {t('backToHome') || 'Back to Home'}
                </Link>

                <h1 style={{
                    fontSize: '2rem',
                    background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textTransform: 'capitalize'
                }}>
                    {category?.name || t('category') || 'Category'}
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                    {products.length} {t('productsFound') || 'products found'}
                </p>
            </div>

            {loading ? (
                <Loading text={t('loadingProducts') || 'Loading products...'} />
            ) : products.length === 0 ? (
                <Card style={{ textAlign: 'center', padding: '3rem' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        {t('noProductsInCategory') || 'No products found in this category'}
                    </p>
                    <Link to="/">
                        <Button>{t('browseAllProducts') || 'Browse All Products'}</Button>
                    </Link>
                </Card>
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
        </div>
    );
};

export default CategoryProducts;
