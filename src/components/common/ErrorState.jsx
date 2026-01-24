import React from 'react';
import { useTranslation } from 'react-i18next';
import Button from './Button';

const ErrorState = ({ message, onRetry }) => {
    const { t } = useTranslation();

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4rem 1rem',
            textAlign: 'center',
            animation: 'fadeIn 0.5s ease-out'
        }}>
            {/* Animated SVG Illustration */}
            <div style={{
                width: '200px',
                height: '200px',
                marginBottom: '2rem',
                position: 'relative'
            }}>
                <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Server Icon */}
                    <g className="server-float">
                        <rect x="50" y="40" width="100" height="120" rx="8" fill="#F3F4F6" stroke="#E5E7EB" strokeWidth="4" />
                        <line x1="65" y1="70" x2="135" y2="70" stroke="#E5E7EB" strokeWidth="4" strokeLinecap="round" />
                        <line x1="65" y1="100" x2="135" y2="100" stroke="#E5E7EB" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="125" cy="130" r="4" fill="#EF4444" className="error-pulse" />
                    </g>

                    {/* Disconnected Plug */}
                    <g className="plug-float">
                        <path d="M140 140L160 160M160 140L140 160" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
                        <circle cx="150" cy="150" r="30" stroke="#EF4444" strokeWidth="4" strokeDasharray="8 8" className="spin-slow" />
                    </g>
                </svg>
            </div>

            <style>
                {`
                    @keyframes float {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-10px); }
                    }
                    @keyframes pulse {
                        0%, 100% { opacity: 1; transform: scale(1); }
                        50% { opacity: 0.5; transform: scale(1.2); }
                    }
                    @keyframes spin {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .server-float {
                        animation: float 3s ease-in-out infinite;
                        transform-origin: center;
                    }
                    .error-pulse {
                        animation: pulse 1.5s ease-in-out infinite;
                        transform-origin: center;
                    }
                    .spin-slow {
                        animation: spin 8s linear infinite;
                        transform-origin: 150px 150px;
                    }
                `}
            </style>

            <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: 'var(--text-primary)',
                marginBottom: '1rem'
            }}>
                {t('oops') || 'Oops!'}
            </h3>

            <p style={{
                color: 'var(--text-secondary)',
                maxWidth: '400px',
                marginBottom: '2rem',
                lineHeight: '1.6'
            }}>
                {message || t('networkErrorDesc') || 'Something went wrong while fetching data. Please check your connection and try again.'}
            </p>

            <Button
                onClick={onRetry}
                style={{
                    minWidth: '150px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                }}
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                    <path d="M16 16h5v5" />
                </svg>
                {t('retry') || 'Try Again'}
            </Button>
        </div>
    );
};

export default ErrorState;
