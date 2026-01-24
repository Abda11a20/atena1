import React from 'react';

// Rating Display Component (Noon-style: ★ 4.5 (1.2K))
const RatingBadge = ({ rating = 0, reviewCount = 0 }) => {
    // Format review count (e.g., 1500 -> 1.5K)
    const formatCount = (count) => {
        if (count >= 1000) {
            return (count / 1000).toFixed(1) + 'K';
        }
        return count;
    };

    // User requested "Star and beside it average example 4.2 then (20)"
    // Layout: ★ 4.2 (20)

    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            fontSize: '0.9rem', // Readable size
            marginTop: '0.5rem'
        }}>
            <span style={{ color: '#fbbf24', fontSize: '1.1rem' }}>★</span>
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                {Number(rating).toFixed(1)}
            </span>
            <span style={{ color: 'var(--text-secondary)' }}>
                ({formatCount(reviewCount)})
            </span>
        </div>
    );
};

export default RatingBadge;
