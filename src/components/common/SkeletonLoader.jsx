import React from 'react';

const SkeletonLoader = ({
    type = 'text',
    count = 1,
    width,
    height,
    circle = false,
    style = {}
}) => {
    // Styles for the shimmer effect
    const shimmerStyle = {
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        borderRadius: circle ? '50%' : '4px',
        width: width || (type === 'text' ? '100%' : type === 'rect' ? '100%' : '50px'),
        height: height || (type === 'text' ? '1rem' : type === 'rect' ? '200px' : '50px'),
        marginBottom: '0.5rem',
        ...style
    };

    const keyframes = `
        @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }
    `;

    return (
        <>
            <style>{keyframes}</style>
            {Array.from({ length: count }).map((_, index) => (
                <div key={index} style={shimmerStyle} className="skeleton-loader"></div>
            ))}
        </>
    );
};

export default SkeletonLoader;
