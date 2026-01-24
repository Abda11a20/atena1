import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import api from '../services/api';
import Button from '../components/common/Button';
import HeroCarousel from '../components/home/HeroCarousel';
import ProductCard from '../components/common/ProductCard';
import SkeletonLoader from '../components/common/SkeletonLoader';
import LogoLoader from '../components/common/LogoLoader';
import ErrorState from '../components/common/ErrorState';
import useProducts from '../hooks/useProducts';
import useDebounce from '../hooks/useDebounce';
import CouponSection from '../components/home/CouponSection';

// Import Category Images
import kidsImg from '../assets/kids.png';
import menImg from '../assets/mens clothes.png';
import womenImg from '../assets/women clothes.png'; // Using one of the provided files

// Map keywords to images
const categoryImages = {
    'kid': kidsImg,
    'baby': kidsImg,
    'child': kidsImg,
    'men': menImg,
    'man': menImg,
    'women': womenImg,
    'woman': womenImg,
    'lady': womenImg,
    // Add more mappings if strictly needed, but text matching below covers most
};

// Category color palette
const categoryColors = [
    { bg: 'linear-gradient(135deg, #d49595 0%, #b87b7b 100%)', icon: '👗' },
    { bg: 'linear-gradient(135deg, #eec0c0 0%, #d49595 100%)', icon: '👠' },
    { bg: 'linear-gradient(135deg, #b87b7b 0%, #a66a6a 100%)', icon: '👜' },
    { bg: 'linear-gradient(135deg, #f0e6e6 0%, #d49595 100%)', icon: '💍' },
    { bg: 'linear-gradient(135deg, #eec0c0 0%, #b87b7b 100%)', icon: '👒' },
    { bg: 'linear-gradient(135deg, #d49595 0%, #eec0c0 100%)', icon: '🧣' },
    { bg: 'linear-gradient(135deg, #b87b7b 0%, #d49595 100%)', icon: '👓' },
    { bg: 'linear-gradient(135deg, #fff0f0 0%, #d49595 100%)', icon: '🎀' },
];

const Home = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    // Initial State derived from URL
    const initialSearch = searchParams.get('search') || '';

    // Data States
    const [categories, setCategories] = useState([]);
    const [coupons, setCoupons] = useState([]);
    const [initialLoading, setInitialLoading] = useState(true);

    // Search State
    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const debouncedSearch = useDebounce(searchTerm, 500);

    // Memoize params to prevent infinite loop/re-renders
    const productParams = React.useMemo(() => ({
        search: initialSearch,
        limit: 12
    }), [initialSearch]);

    // Use Custom Hook for Products
    const {
        products,
        loading: productsLoading,
        error: productsError,
        setFilters,
        filters,
        pagination
    } = useProducts(productParams);

    // Sync Search with URL and Filters
    useEffect(() => {
        setSearchParams(prev => {
            const newParams = new URLSearchParams(prev);
            if (debouncedSearch) newParams.set('search', debouncedSearch);
            else newParams.delete('search');
            return newParams;
        });

        setFilters(prev => ({ ...prev, search: debouncedSearch, page: 1 }));
    }, [debouncedSearch, setSearchParams, setFilters]);

    // Fetch Static Data (Categories & Coupons)
    useEffect(() => {
        const fetchStaticData = async () => {
            try {
                // Run in parallel but handle errors individually so one failure doesn't break the other
                const [categoriesResult, couponsResult] = await Promise.allSettled([
                    api.get('/category/?size=50'),
                    api.get('/coupon/')
                ]);

                // Handle Categories
                if (categoriesResult.status === 'fulfilled') {
                    const categoriesRes = categoriesResult.value;
                    setCategories(categoriesRes.data.data || categoriesRes.data.categories || categoriesRes.data || []);
                } else {
                    console.error("Failed to fetch categories", categoriesResult.reason);
                }

                // Handle Coupons
                if (couponsResult.status === 'fulfilled') {
                    const couponsRes = couponsResult.value;
                    const allCoupons = couponsRes.data.data || couponsRes.data.coupons || couponsRes.data || [];
                    const activeCoupons = allCoupons.filter(coupon => {
                        const now = new Date();
                        return new Date(coupon.fromDate) <= now && now <= new Date(coupon.toDate);
                    });
                    setCoupons(activeCoupons);
                } else {
                    console.error("Failed to fetch coupons", couponsResult.reason);
                }
            } catch (error) {
                console.error("Unexpected error in fetchStaticData", error);
            } finally {
                setInitialLoading(false);
            }
        };

        fetchStaticData();
    }, []);

    const handlePageChange = (newPage) => {
        setFilters(prev => ({ ...prev, page: newPage }));
        // smooth scroll to products section
        document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
    };

    if (initialLoading) {
        return (
            <div className="container" style={{ padding: '2rem 0', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LogoLoader />
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>


            {/* Hero Section */}
            {!searchTerm && (
                <>
                    <section style={{ marginBottom: '2rem', textAlign: 'center' }}>
                        <h1 style={{
                            fontSize: '2.5rem',
                            marginBottom: '0',
                            background: 'linear-gradient(to right, var(--primary-color), var(--primary-dark))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            {t('browseOurSite')}
                        </h1>
                    </section>
                    <HeroCarousel />
                </>
            )}

            {/* Categories Section (Hide when searching) */}
            {!searchTerm && categories.length > 0 && (
                <section style={{ marginBottom: '4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}>
                            {t('shopByCategory') || 'Shop by Category'}
                        </h2>
                    </div>

                    <div className="categories-scroll-container" style={{
                        display: 'flex',
                        gap: '2rem',
                        overflowX: 'auto',
                        padding: '1rem 1rem 2rem',
                        scrollBehavior: 'smooth',
                        scrollbarWidth: 'none'
                    }}>
                        {categories.map((category, index) => {
                            // Helper to get icon based on name
                            const getCategoryIcon = (name) => {
                                const n = name.toLowerCase();
                                if (n.includes('men') && !n.includes('wo')) return '👔';
                                if (n.includes('women') || n.includes('lady')) return '👗';
                                if (n.includes('kid') || n.includes('baby') || n.includes('child')) return '🧸';
                                if (n.includes('glass') || n.includes('eye')) return '👓';
                                if (n.includes('shoe') || n.includes('foot')) return '👠';
                                if (n.includes('bag') || n.includes('purse')) return '👜';
                                if (n.includes('watch') || n.includes('time')) return '⌚';
                                if (n.includes('sport') || n.includes('gym')) return '🏃';
                                return categoryColors[index % categoryColors.length].icon; // Fallback
                            };

                            const icon = getCategoryIcon(category.name);
                            const colorScheme = categoryColors[index % categoryColors.length];

                            return (
                                <Link
                                    key={category._id}
                                    to={`/category/${category._id}`}
                                    style={{ textDecoration: 'none', flexShrink: 0 }}
                                >
                                    <div
                                        style={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '1rem',
                                            cursor: 'pointer',
                                            transition: 'transform 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                    >
                                        <div className="category-card" style={{
                                            width: '160px', // Increased size for better visibility
                                            height: '160px',
                                            borderRadius: '24px', // Smooth rounded corners
                                            background: 'var(--surface-color)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)', // Premium shadow
                                            position: 'relative',
                                            overflow: 'hidden',
                                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                            border: '4px solid var(--surface-color)', // White border effect
                                        }}>
                                            <div style={{
                                                position: 'absolute',
                                                top: 0, left: 0, width: '100%', height: '100%',
                                                background: colorScheme.bg,
                                                opacity: 0.1
                                            }} />

                                            {/* Image or Icon Logic */}
                                            {(() => {
                                                const lowerName = category.name.toLowerCase();
                                                let matchedImage = null;

                                                // Check for image match
                                                if (lowerName.includes('kid') || lowerName.includes('baby')) matchedImage = kidsImg;
                                                else if (lowerName.includes('women') || lowerName.includes('lady')) matchedImage = womenImg;
                                                else if (lowerName.includes('men') && !lowerName.includes('wo')) matchedImage = menImg;

                                                if (matchedImage) {
                                                    return (
                                                        <img
                                                            src={matchedImage}
                                                            alt={category.name}
                                                            style={{
                                                                width: '100%',
                                                                height: '100%',
                                                                objectFit: 'cover',
                                                                zIndex: 1
                                                            }}
                                                        />
                                                    );
                                                }

                                                // Fallback to Icon
                                                return (
                                                    <span style={{ fontSize: '3rem', zIndex: 1, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
                                                        {icon}
                                                    </span>
                                                );
                                            })()}
                                        </div>
                                        <span style={{
                                            fontWeight: 600,
                                            fontSize: '1rem',
                                            textTransform: 'capitalize',
                                            color: 'var(--text-primary)',
                                            textAlign: 'center',
                                            letterSpacing: '0.02em',
                                            maxWidth: '110px',
                                            lineHeight: 1.3
                                        }}>
                                            {category.name}
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>
            )
            }

            {/* Promo Cards (Hide when searching) */}
            {
                !searchTerm && (
                    <section style={{ marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            🔥 {t('exclusiveDeals') || 'Exclusive Deals & Offers'}
                        </h2>

                        {/* Promo Cards Grid - 2 Cols on mobile */}
                        <div className="promo-cards-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                            gap: '1rem',
                            marginBottom: '2rem'
                        }}>
                            {/* Flash Sale Card */}
                            <div style={{
                                borderRadius: '16px',
                                position: 'relative',
                                overflow: 'hidden',
                                height: '320px',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)';
                                }}
                            >
                                {/* Background Image */}
                                <img
                                    src="/assets/flash sale.png"
                                    alt="Flash Sale"
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                                {/* Gradient Overlay */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 40%, transparent 100%)'
                                }}></div>
                                {/* Text Content at Top */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    padding: '1.5rem',
                                    zIndex: 2
                                }}>
                                    <h3 style={{
                                        color: 'white',
                                        fontSize: '1.5rem',
                                        fontWeight: 'bold',
                                        textAlign: 'center',
                                        textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
                                        margin: 0
                                    }}>
                                        {t('amazingDealsOffers')}
                                    </h3>
                                </div>
                            </div>

                            {/* Discount Card */}
                            <div style={{
                                borderRadius: '16px',
                                position: 'relative',
                                overflow: 'hidden',
                                height: '320px',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)';
                                }}
                            >
                                {/* Background Image */}
                                <img
                                    src="/assets/discount.png"
                                    alt="Discount"
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                                {/* Gradient Overlay */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 40%, transparent 100%)'
                                }}></div>
                                {/* Text Content at Top */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    padding: '1.5rem',
                                    zIndex: 2
                                }}>
                                    <h3 style={{
                                        color: 'white',
                                        fontSize: '1.5rem',
                                        fontWeight: 'bold',
                                        textAlign: 'center',
                                        textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
                                        margin: 0
                                    }}>
                                        {t('unrepeatedDiscounts')}
                                    </h3>
                                </div>
                            </div>

                            {/* Limited Edition Card */}
                            <div style={{
                                borderRadius: '16px',
                                position: 'relative',
                                overflow: 'hidden',
                                height: '320px',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.2)';
                                }}
                            >
                                {/* Background Image */}
                                <img
                                    src="/assets/limeted.png"
                                    alt="Limited Edition"
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                                {/* Gradient Overlay */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 40%, transparent 100%)'
                                }}></div>
                                {/* Text Content at Top */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    padding: '1.5rem',
                                    zIndex: 2
                                }}>
                                    <h3 style={{
                                        color: 'white',
                                        fontSize: '1.5rem',
                                        fontWeight: 'bold',
                                        textAlign: 'center',
                                        textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
                                        margin: 0
                                    }}>
                                        {t('catchOpportunity')}
                                    </h3>
                                </div>
                            </div>
                        </div>

                    </section>
                )
            }

            {/* Coupons Section (Hide when searching) */}
            {!searchTerm && <CouponSection coupons={coupons} />}

            {/* All Products Section */}
            <section id="products-section">
                <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    📦 {searchTerm ? (t('searchResults') || 'Search Results') : (t('allProducts') || 'All Products')}
                </h2>

                {productsLoading ? (
                    <div style={{ height: '400px' }}>
                        <LogoLoader />
                    </div>
                ) : productsError ? (
                    <ErrorState
                        message={productsError}
                        onRetry={() => window.location.reload()}
                    />
                ) : products.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {t('noProducts') || 'No products available'}
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="products-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem', alignItems: 'center' }}>
                            <Button
                                onClick={() => handlePageChange(filters.page - 1)}
                                disabled={filters.page === 1}
                                variant="outline"
                            >
                                {t('previous') || 'Previous'}
                            </Button>
                            <span style={{ fontWeight: 'bold' }}>
                                {t('page') || 'Page'} {filters.page}
                            </span>
                            <Button
                                onClick={() => handlePageChange(filters.page + 1)}
                                disabled={products.length < filters.limit} // Simple check if last page (rough)
                                variant="outline"
                            >
                                {t('next') || 'Next'}
                            </Button>
                        </div>
                    </>
                )}
            </section>
        </div >
    );
};

export default Home;
