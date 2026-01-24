import React from 'react';

const LogoLoader = () => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            minHeight: '400px',
            background: 'var(--background-color)'
        }}>
            <div style={{ position: 'relative' }}>
                {/* Pulse Ring effect */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    border: '2px solid var(--primary-color)',
                    animation: 'ripple 1.5s linear infinite',
                    opacity: 0
                }}></div>

                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    border: '2px solid var(--primary-color)',
                    animation: 'ripple 1.5s linear infinite 0.5s',
                    opacity: 0
                }}></div>

                {/* Logo Image */}
                <img
                    src="/assets/logo.jpg"
                    alt="Loading..."
                    style={{
                        width: '80px',
                        height: '80px',
                        objectFit: 'contain',
                        borderRadius: '50%',
                        position: 'relative',
                        zIndex: 10,
                        backgroundColor: 'white',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                        animation: 'breathing 2s ease-in-out infinite'
                    }}
                />
            </div>

            <style>
                {`
                    @keyframes ripple {
                        0% {
                            width: 80px;
                            height: 80px;
                            opacity: 0.5;
                        }
                        100% {
                            width: 150px;
                            height: 150px;
                            opacity: 0;
                        }
                    }
                    @keyframes breathing {
                        0% { transform: scale(1); }
                        50% { transform: scale(1.05); }
                        100% { transform: scale(1); }
                    }
                `}
            </style>
        </div>
    );
};

export default LogoLoader;
