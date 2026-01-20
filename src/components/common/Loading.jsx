import React from 'react';

const Loading = ({ size = 120, text }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem',
            minHeight: '300px'
        }}>
            <div style={{
                width: size,
                height: size,
                animation: 'pulse 1.5s ease-in-out infinite'
            }}>
                <img
                    src="/3f63e402-92f6-445c-aca4-f253f6623195.jpg"
                    alt="Atena"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        borderRadius: '12px'
                    }}
                />
            </div>
            {text && (
                <p style={{
                    marginTop: '1rem',
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem'
                }}>
                    {text}
                </p>
            )}
            <style>{`
                @keyframes pulse {
                    0%, 100% { 
                        opacity: 1; 
                        transform: scale(1); 
                    }
                    50% { 
                        opacity: 0.6; 
                        transform: scale(0.95); 
                    }
                }
            `}</style>
        </div>
    );
};

export default Loading;
