import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useTranslation } from 'react-i18next';
import logo from '../assets/3f63e402-92f6-445c-aca4-f253f6623195.jpg';

// SVG Icons
const EmailIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
);

const HomeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
);

const ForgotPassword = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);
        try {
            const { data } = await api.post('/auth/forget-password', { email });
            setMessage(data.message || 'OTP sent to your email!');
            setSent(true);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    const inputWrapperStyle = {
        position: 'relative',
        marginBottom: '1rem'
    };

    const iconStyle = {
        position: 'absolute',
        left: '12px',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--text-secondary)',
        display: 'flex',
        alignItems: 'center',
        pointerEvents: 'none'
    };

    const inputStyle = {
        width: '100%',
        padding: '0.75rem',
        paddingLeft: '44px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        outline: 'none',
        backgroundColor: 'var(--surface-color)',
        color: 'var(--text-primary)',
        transition: 'border-color 0.2s',
        fontFamily: 'inherit',
        fontSize: '1rem'
    };

    return (
        <div className="container" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            {/* Home Button - Top Right */}
            <Link
                to="/"
                style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    zIndex: 10
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.25)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
                }}
                title="Go to Home"
            >
                <HomeIcon />
            </Link>

            <Card style={{ width: '100%', maxWidth: '400px' }}>
                {/* Logo Section */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '1.5rem'
                }}>
                    <img
                        src={logo}
                        alt="Atena Logo"
                        style={{
                            width: '100px',
                            height: '100px',
                            objectFit: 'contain',
                            borderRadius: '50%',
                            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                        }}
                    />
                </div>

                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>
                    {t('forgotPassword') || 'Forgot Password'}
                </h2>

                {error && <div style={{ color: 'var(--error-color)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                {message && <div style={{ color: 'var(--success-color)', marginBottom: '1rem', textAlign: 'center' }}>{message}</div>}

                {!sent ? (
                    <form onSubmit={handleSubmit}>
                        <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                            {t('forgotPasswordDesc') || 'Enter your email to receive an OTP'}
                        </p>

                        {/* Email Input with Icon */}
                        <div style={inputWrapperStyle}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                            <div style={{ position: 'relative' }}>
                                <span style={iconStyle}>
                                    <EmailIcon />
                                </span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    style={inputStyle}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                                    placeholder="example@email.com"
                                />
                            </div>
                        </div>

                        <Button type="submit" loading={loading} style={{ width: '100%' }}>
                            {t('sendOTP') || 'Send OTP'}
                        </Button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                            {t('otpSentDesc') || 'Check your email for the OTP code'}
                        </p>
                        <Link to="/reset-password" className="btn btn-primary" style={{ display: 'inline-block', padding: '0.75rem 2rem' }}>
                            {t('resetPassword') || 'Reset Password'}
                        </Link>
                    </div>
                )}

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>
                        {t('backToLogin') || 'Back to Login'}
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default ForgotPassword;
