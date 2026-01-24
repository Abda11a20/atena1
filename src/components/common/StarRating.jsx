import React from 'react';

const StarRating = ({ rating, count, size = 16, color = '#fbbf24' }) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    // Generate stars
    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            // Full Star
            stars.push(
                <span key={i} style={{ color }}>
                    ★
                </span>
            );
        } else if (i === fullStars + 1 && hasHalfStar) {
            // Half Star (approximate using CSS or a specific char if available, using standard star with opacity/gradient approach often cleaner, but for simplicity here:)
            // We'll use a specific way to show half star or just full star logic for now. 
            // Better: SVG for precise control.
            stars.push(
                <span key={i} style={{ position: 'relative', display: 'inline-block', color: '#e5e7eb' }}>
                    ★
                    <span style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: '50%',
                        overflow: 'hidden',
                        color: color
                    }}>★</span>
                </span>
            );
        } else {
            // Empty Star
            stars.push(
                <span key={i} style={{ color: '#e5e7eb' }}>
                    ★
                </span>
            );
        }
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: `${size}px`, lineHeight: 1 }}>
            <div style={{ display: 'flex' }}>{stars}</div>
            {count !== undefined && (
                <span style={{
                    fontSize: '0.8em',
                    color: 'var(--text-secondary)',
                    fontWeight: 500,
                    marginLeft: '4px'
                }}>
                    ({count})
                </span>
            )}
        </div>
    );
};

export default StarRating;
