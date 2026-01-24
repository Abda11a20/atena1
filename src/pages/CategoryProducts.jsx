import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/common/Card';
import ProductCard from '../components/common/ProductCard';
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



const CategoryProducts = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState(null);
    const [loading, setLoading] = useState(true);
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
                    <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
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
