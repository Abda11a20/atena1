import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/common/Loading';

const AuthCallback = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { checkUserLoggedIn } = useAuth();
    const [error, setError] = useState(null);

    useEffect(() => {
        handleCallback();
    }, []);

    const handleCallback = async () => {
        // Get token from URL query params
        const token = searchParams.get('token');
        const errorParam = searchParams.get('error');

        if (errorParam) {
            setError(errorParam);
            setTimeout(() => navigate('/login'), 3000);
            return;
        }

        if (token) {
            // Store token in localStorage
            localStorage.setItem('token', token);

            // Refresh user state in AuthContext
            await checkUserLoggedIn();

            // Redirect to home page
            navigate('/');
        } else {
            setError('No token received from authentication');
            setTimeout(() => navigate('/login'), 3000);
        }
    };

    if (error) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
                <h2 style={{ color: 'var(--error-color)' }}>Authentication Failed</h2>
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>{error}</p>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                    Redirecting to login...
                </p>
            </div>
        );
    }

    return (
        <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
            <Loading text="Completing authentication..." size={100} />
            <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                Please wait while we sign you in...
            </p>
        </div>
    );
};

export default AuthCallback;
