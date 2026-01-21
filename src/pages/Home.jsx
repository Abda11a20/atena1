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

// Hero Carousel Component
const HeroCarousel = () => {
    const { t } = useTranslation();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const carouselImages = [
        {
            src: '/assets/Gemini_Generated_Image_eikq97eikq97eikq.png',
            title: t('newArrivals') || 'New Arrivals',
            subtitle: t('discoverLatest') || 'Discover the latest fashion trends'
        },
        {
            src: '/assets/Gemini_Generated_Image_fzp8onfzp8onfzp8.png',
            title: t('exclusiveCollection') || 'Exclusive Collection',
            subtitle: t('premiumQuality') || 'Premium quality products just for you'
        },
        {
            src: '/assets/Gemini_Generated_Image_il36tsil36tsil36.png',
            title: t('summerSale') || 'Summer Sale',
            subtitle: t('upToDiscount') || 'Up to 50% off on selected items'
        },
        {
            src: '/assets/Gemini_Generated_Image_la25msla25msla25.png',
            title: t('trendingNow') || 'Trending Now',
            subtitle: t('shopTrending') || 'Shop the most popular styles'
        },
        {
            src: '/assets/Gemini_Generated_Image_m4o5u1m4o5u1m4o5.png',
            title: t('bestSellers') || 'Best Sellers',
            subtitle: t('customerFavorites') || 'Customer favorites of the season'
        },
        {
            src: '/assets/Gemini_Generated_Image_oec7boec7boec7bo.png',
            title: t('limitedEdition') || 'Limited Edition',
            subtitle: t('exclusiveItems') || 'Exclusive items you won\'t find anywhere else'
        }
    ];

    useEffect(() => {
        if (isHovered) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [isHovered, carouselImages.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    };

    return (
        <section
            style={{ marginBottom: '3rem' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                height: '550px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
            }}>
                {/* Slides */}
                {carouselImages.map((image, index) => (
                    <div
                        key={index}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: currentSlide === index ? 1 : 0,
                            transform: currentSlide === index ? 'scale(1)' : 'scale(1.05)',
                            transition: 'opacity 0.7s ease-in-out, transform 0.7s ease-in-out',
                            zIndex: currentSlide === index ? 1 : 0
                        }}
                    >
                        <img
                            src={image.src}
                            alt={image.title}
                            style={{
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
                            background: 'linear-gradient(135deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
                        }}></div>

                        {/* Content */}
                        <div style={{
                            position: 'absolute',
                            bottom: '60px',
                            left: '40px',
                            color: 'white',
                            zIndex: 2,
                            opacity: currentSlide === index ? 1 : 0,
                            transform: currentSlide === index ? 'translateY(0)' : 'translateY(20px)',
                            transition: 'all 0.5s ease-in-out 0.2s'
                        }}>
                            <h2 style={{
                                fontSize: '2.5rem',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                                textShadow: '2px 2px 10px rgba(0,0,0,0.3)'
                            }}>
                                {image.title}
                            </h2>
                            <p style={{
                                fontSize: '1.2rem',
                                opacity: 0.9,
                                textShadow: '1px 1px 5px rgba(0,0,0,0.3)'
                            }}>
                                {image.subtitle}
                            </p>
                        </div>
                    </div>
                ))}

                {/* Navigation Arrows */}
                <button
                    onClick={prevSlide}
                    style={{
                        position: 'absolute',
                        left: '20px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(10px)',
                        border: 'none',
                        color: 'white',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        opacity: isHovered ? 1 : 0
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                >
                    ‹
                </button>
                <button
                    onClick={nextSlide}
                    style={{
                        position: 'absolute',
                        right: '20px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(10px)',
                        border: 'none',
                        color: 'white',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        zIndex: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                        opacity: isHovered ? 1 : 0
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                >
                    ›
                </button>

                {/* Dots Navigation */}
                <div style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '10px',
                    zIndex: 10
                }}>
                    {carouselImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            style={{
                                width: currentSlide === index ? '30px' : '10px',
                                height: '10px',
                                borderRadius: '5px',
                                background: currentSlide === index
                                    ? 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))'
                                    : 'rgba(255,255,255,0.5)',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: currentSlide === index ? '0 2px 10px rgba(0,0,0,0.3)' : 'none'
                            }}
                        />
                    ))}
                </div>

                {/* Progress Bar */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'rgba(255,255,255,0.2)'
                }}>
                    <div style={{
                        height: '100%',
                        width: `${((currentSlide + 1) / carouselImages.length) * 100}%`,
                        background: 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))',
                        transition: 'width 0.5s ease'
                    }}></div>
                </div>
            </div>
        </section>
    );
};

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

    // Rating Display Component (Noon-style: ★ 4.5 (1.2K))
    const RatingBadge = ({ rating = 0, reviewCount = 0 }) => {
        // Don't show if no ratings
        if (rating === 0 && reviewCount === 0) return null;

        // Format review count (e.g., 1500 -> 1.5K)
        const formatCount = (count) => {
            if (count >= 1000) {
                return (count / 1000).toFixed(1) + 'K';
            }
            return count;
        };

        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.8rem'
            }}>
                <span style={{ color: '#fbbf24' }}>★</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {rating.toFixed(1)}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>
                    ({formatCount(reviewCount)})
                </span>
            </div>
        );
    };

    // Product Card Component
    const ProductCard = ({ product }) => {
        // Access rating from various possible field names
        const rating = product.rate || product.averageRating || product.rating || product.rateAvg || 0;
        const reviewCount = product.rateNum || product.ratingsCount || product.numReviews || product.reviewCount || 0;

        return (
            <div style={{
                position: 'relative',
                borderRadius: '16px',
                padding: '2px',
                background: 'linear-gradient(135deg, #667eea, #764ba2, #f59e0b, #10b981)',
                backgroundSize: '300% 300%',
                animation: 'glowBorder 4s ease infinite',
                transition: 'transform 0.3s, box-shadow 0.3s'
            }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
            >
                <Card style={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    overflow: 'hidden',
                    padding: 0,
                    borderRadius: '14px',
                    background: 'var(--surface-color)'
                }}>
                    {/* Image */}
                    <div style={{ height: '200px', background: '#f1f5f9', overflow: 'hidden', position: 'relative' }}>
                        <img
                            src={getProductImage(product)}
                            alt={product.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                            onError={(e) => {
                                e.target.src = 'https://placehold.co/400x300?text=No+Image';
                            }}
                            onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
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
                                boxShadow: '0 4px 12px rgba(255,71,87,0.5)'
                            }}>
                                -{product.discount}%
                            </span>
                        )}
                    </div>

                    {/* Content */}
                    <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                        {/* Name */}
                        <h3 style={{
                            marginBottom: '0.4rem',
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

                        {/* Rating */}
                        <div style={{ marginBottom: '0.6rem' }}>
                            <RatingBadge rating={rating} reviewCount={reviewCount} />
                        </div>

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
            </div>
        );
    };

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            {/* Hero Section */}
            <section style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{
                    fontSize: '2.5rem',
                    marginBottom: '0',
                    background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    تصفح موقعنا
                </h1>
            </section>

            {/* Animated Image Carousel Section */}
            <HeroCarousel />

            {/* Categories Section */}
            {categories.length > 0 && (
                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        🏷️ {t('shopByCategory') || 'Shop by Category'}
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '2rem',
                        justifyItems: 'center'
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
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        cursor: 'pointer',
                                        transition: 'transform 0.3s'
                                    }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'scale(1.1)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'scale(1)';
                                        }}
                                    >
                                        {/* Circular Category */}
                                        <div style={{
                                            width: '100px',
                                            height: '100px',
                                            borderRadius: '50%',
                                            background: colorScheme.bg,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                                            position: 'relative',
                                            overflow: 'hidden'
                                        }}>
                                            {/* Decorative Circle */}
                                            <div style={{
                                                position: 'absolute',
                                                top: '-10px',
                                                right: '-10px',
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '50%',
                                                background: 'rgba(255,255,255,0.2)'
                                            }}></div>
                                            <span style={{ fontSize: '2.5rem', zIndex: 1 }}>
                                                {colorScheme.icon}
                                            </span>
                                        </div>
                                        {/* Category Name */}
                                        <span style={{
                                            fontWeight: 600,
                                            fontSize: '0.95rem',
                                            textTransform: 'capitalize',
                                            color: 'var(--text-primary)',
                                            textAlign: 'center'
                                        }}>
                                            {category.name}
                                        </span>
                                        {/* Product Count */}
                                        <span style={{
                                            fontSize: '0.8rem',
                                            color: 'var(--text-secondary)',
                                            background: 'var(--surface-color)',
                                            padding: '0.2rem 0.75rem',
                                            borderRadius: '15px',
                                            border: '1px solid var(--border-color)'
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

            {/* Promotional Cards & Coupons Section */}
            <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    🔥 {t('exclusiveDeals') || 'Exclusive Deals & Offers'}
                </h2>

                {/* Promo Cards Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem',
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
                                عروض وخصومات مذهله ⚡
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
                                خصومات لا تتكرر مره اخري 🎯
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
                                ألحق الفرصه قبل ما تخلص 💎
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Coupons Grid */}
                {coupons.length > 0 && (
                    <>
                        <h3 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', marginTop: '2rem' }}>
                            🎫 {t('activeCoupons') || 'Active Coupons'}
                        </h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '1rem'
                        }}>
                            {coupons.map((coupon, index) => {
                                const couponColors = [
                                    { bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', accent: '#ffd700' },
                                    { bg: 'linear-gradient(135deg, #2d1b69 0%, #11998e 100%)', accent: '#38ef7d' },
                                    { bg: 'linear-gradient(135deg, #4a1942 0%, #b91372 100%)', accent: '#ff6b9d' },
                                    { bg: 'linear-gradient(135deg, #0f3460 0%, #16537e 100%)', accent: '#4facfe' }
                                ];
                                const colorScheme = couponColors[index % couponColors.length];

                                return (
                                    <div
                                        key={coupon._id}
                                        style={{
                                            background: colorScheme.bg,
                                            borderRadius: '16px',
                                            padding: '1.25rem',
                                            position: 'relative',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '1rem',
                                            cursor: 'pointer',
                                            transition: 'transform 0.2s, box-shadow 0.2s',
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-4px)';
                                            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                                        }}
                                    >
                                        {/* Left side - Discount Info */}
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <div style={{
                                                width: '70px',
                                                height: '70px',
                                                borderRadius: '12px',
                                                background: 'rgba(255,255,255,0.1)',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                backdropFilter: 'blur(10px)'
                                            }}>
                                                <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: colorScheme.accent }}>
                                                    {coupon.discountAmount}
                                                </span>
                                                <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', fontWeight: 'bold' }}>
                                                    {coupon.discountType === 'percentage' ? '%' : 'EGP'} {t('off') || 'OFF'}
                                                </span>
                                            </div>
                                            <div>
                                                <p style={{ color: 'white', fontWeight: 'bold', fontSize: '1rem', marginBottom: '0.25rem' }}>
                                                    {t('useCode') || 'Use Code'}:
                                                </p>
                                                <div style={{
                                                    background: 'rgba(255,255,255,0.15)',
                                                    padding: '0.4rem 0.8rem',
                                                    borderRadius: '8px',
                                                    border: '1px dashed rgba(255,255,255,0.4)'
                                                }}>
                                                    <span style={{
                                                        color: colorScheme.accent,
                                                        fontWeight: 'bold',
                                                        fontFamily: 'monospace',
                                                        fontSize: '1.1rem',
                                                        letterSpacing: '2px'
                                                    }}>
                                                        {coupon.code}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right side - Validity */}
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.3rem',
                                                justifyContent: 'flex-end',
                                                marginBottom: '0.5rem'
                                            }}>
                                                <span style={{ fontSize: '1rem' }}>⏰</span>
                                                <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem' }}>
                                                    {t('validUntil') || 'Valid until'}
                                                </span>
                                            </div>
                                            <span style={{
                                                color: '#4ade80',
                                                fontWeight: 'bold',
                                                fontSize: '0.9rem'
                                            }}>
                                                {new Date(coupon.toDate).toLocaleDateString()}
                                            </span>
                                        </div>

                                        {/* Decorative elements */}
                                        <div style={{
                                            position: 'absolute',
                                            top: '-20px',
                                            left: '-20px',
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: 'rgba(255,255,255,0.05)'
                                        }}></div>
                                        <div style={{
                                            position: 'absolute',
                                            bottom: '-15px',
                                            right: '30%',
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            background: 'rgba(255,255,255,0.03)'
                                        }}></div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </section>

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
