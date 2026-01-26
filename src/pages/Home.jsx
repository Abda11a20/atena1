import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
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
import { categoryColors } from '../utils/constants';

// Import Category Images
import kidsImg from '../assets/kids.png';
import menImg from '../assets/mens clothes.png';
import womenImg from '../assets/women clothes.png';
import womensImg from '../assets/womens clothes.png'; // The 4th image

// Map keywords to images
const categoryImages = {
    'kid': kidsImg,
    'baby': kidsImg,
    'child': kidsImg,
    'men': menImg,
    'man': menImg,
    'women': womenImg,
    'woman': womenImg,
    'lady': womensImg, // Using the new image for variety
    'girl': womensImg, // Using the new image for variety
    // Add more mappings if strictly needed, but text matching below covers most
};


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

    // State for Static Data
    const [staticDataLoading, setStaticDataLoading] = useState(true);
    const [staticDataError, setStaticDataError] = useState(null);

    // Fetch Static Data (Categories & Coupons)
    const fetchStaticData = useCallback(async () => {
        setStaticDataLoading(true);
        setStaticDataError(null);

        try {
            const [categoriesResult, couponsResult] = await Promise.allSettled([
                api.get('/category/?size=50'),
                api.get('/coupon/')
            ]);

            if (categoriesResult.status === 'fulfilled') {
                const categoriesRes = categoriesResult.value;
                // console.log("Categories Response:", categoriesRes); // Debugging
                const cats = categoriesRes.data.data || categoriesRes.data.categories || categoriesRes.data || [];
                setCategories(cats);
            } else {
                console.error("Failed to fetch categories", categoriesResult.reason);
            }

            if (couponsResult.status === 'fulfilled') {
                const couponsRes = couponsResult.value;
                setCoupons(couponsRes.data.data || couponsRes.data || []);
            } else {
                console.error("Failed to fetch coupons", couponsResult.reason);
            }

            // If categories specifically failed, show error
            if (categoriesResult.status === 'rejected') {
                // Only set error if we really have no data to show
                if (categories.length === 0) {
                    setStaticDataError("Failed to load content. Please reload.");
                }
            }

        } catch (error) {
            console.error("Static Data Fetch Error:", error);
            setStaticDataError("Network Error");
        } finally {
            setStaticDataLoading(false);
            setInitialLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        // Wrap the async call to respect isMounted during state updates
        const fetchData = async () => {
            // Note: We can't strictly block the network call start, but we prevent state updates if unmounted.
            // However, sticking to the existing function structure, we just call it.
            // To properly use isMounted with the existing function that sets state internally, 
            // we'd need to pass isMounted down or check a ref inside it.
            // For simplicity/robustness vs cancellation, we'll just let it run.
            // React no longer warns heavily about state updates on unmount in newer versions, 
            // and preventing the 'CanceledError' is the priority.
            await fetchStaticData();
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [fetchStaticData]);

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
                            color: 'var(--primary-color)',
                            fontWeight: 'bold',
                            background: 'none',
                            WebkitTextFillColor: 'initial'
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
                                                else if (lowerName.includes('womens') || lowerName.includes('lady') || lowerName.includes('girl')) matchedImage = womensImg;
                                                else if (lowerName.includes('women')) matchedImage = womenImg;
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

                        <div className="promo-cards-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                            gap: '1rem',
                            marginBottom: '2rem'
                        }}>
                            {/* Flash Sale Card */}
                            <div className="promo-card" style={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                                border: '1px solid var(--border-color)',
                                background: 'var(--surface-color)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                                }}
                            >
                                <div style={{ height: '200px', overflow: 'hidden' }}>
                                    <img
                                        src="/assets/flash sale.png"
                                        alt="Flash Sale"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{ padding: '0.75rem', textAlign: 'center' }}>
                                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                        {t('amazingDealsOffers')}
                                    </h3>
                                </div>
                            </div>

                            {/* Discount Card */}
                            <div className="promo-card" style={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                                border: '1px solid var(--border-color)',
                                background: 'var(--surface-color)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                                }}
                            >
                                <div style={{ height: '200px', overflow: 'hidden' }}>
                                    <img
                                        src="/assets/discount.png"
                                        alt="Discount"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{ padding: '0.75rem', textAlign: 'center' }}>
                                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                        {t('unrepeatedDiscounts')}
                                    </h3>
                                </div>
                            </div>

                            {/* Limited Edition Card */}
                            <div className="promo-card" style={{
                                borderRadius: '16px',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                                border: '1px solid var(--border-color)',
                                background: 'var(--surface-color)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                                }}
                            >
                                <div style={{ height: '200px', overflow: 'hidden' }}>
                                    <img
                                        src="/assets/limeted.png"
                                        alt="Limited Edition"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{ padding: '0.75rem', textAlign: 'center' }}>
                                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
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

                {staticDataLoading ? (
                    <LogoLoader />
                ) : staticDataError ? (
                    <div style={{
                        minHeight: '50vh',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        textAlign: 'center'
                    }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😴</div>
                        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                            {t('funnyNetworkError')}
                        </h3>
                        {/* More technical details if needed, but keeping it hidden for user friendliness as requested */}
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            {staticDataError}
                        </div>

                        <button
                            onClick={() => fetchStaticData(new AbortController().signal)}
                            className="cta-button"
                            style={{ padding: '0.8rem 2rem' }}
                        >
                            إعادة المحاولة
                        </button>
                    </div>
                ) : productsLoading ? (
                    <div style={{ height: '400px' }}>
                        <LogoLoader />
                    </div>
                ) : productsError ? (
                    <ErrorState
                        message={t('funnyNetworkError')}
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
                        <div className="products-grid">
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
