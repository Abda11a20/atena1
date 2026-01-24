import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const HeroCarousel = () => {
    const { t } = useTranslation();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    // Using absolute paths for assets assuming they are in public folder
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

export default HeroCarousel;
