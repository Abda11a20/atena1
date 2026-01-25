import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { useTranslation } from 'react-i18next';

// Icons
const UserIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

const MailIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
);

const PhoneIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const EditIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
);

const LockIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
);

const ShoppingBagIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
);

const SettingsIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
);

const XIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const EyeIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

const EyeOffIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
    </svg>
);

const Profile = () => {
    const { t } = useTranslation();
    const { user, checkUserLoggedIn } = useAuth();
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        setFormData({
            name: user.name || '',
            phone: user.phone || '',
            email: user.email || '',
            password: ''
        });
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const updateData = {};
            if (formData.name) updateData.name = formData.name;
            if (formData.phone) updateData.phone = formData.phone;
            if (formData.password) updateData.password = formData.password;

            const { data } = await api.put('/auth/profile', updateData);
            setSuccess(data.message || 'Profile updated successfully!');
            await checkUserLoggedIn();
            setIsEditing(false);
            setFormData(prev => ({ ...prev, password: '' }));
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        setFormData({
            name: user.name || '',
            phone: user.phone || '',
            email: user.email || '',
            password: ''
        });
        setError('');
    };

    if (!user) {
        return null;
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                {/* Header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '2rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>👤</span>
                        <h1 style={{ margin: 0 }}>{t('profile') || 'My Profile'}</h1>
                    </div>
                    {!isEditing && (
                        <Button
                            onClick={() => setIsEditing(true)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                background: 'var(--primary-color)'
                            }}
                        >
                            <EditIcon />
                            {t('edit') || 'Edit Profile'}
                        </Button>
                    )}
                </div>

                {/* Messages */}
                {error && (
                    <div style={{
                        color: '#dc2626',
                        marginBottom: '1rem',
                        padding: '1rem',
                        background: 'rgba(220, 38, 38, 0.1)',
                        borderRadius: '12px',
                        border: '1px solid rgba(220, 38, 38, 0.2)'
                    }}>
                        {error}
                    </div>
                )}
                {success && (
                    <div style={{
                        color: '#16a34a',
                        marginBottom: '1rem',
                        padding: '1rem',
                        background: 'rgba(22, 163, 74, 0.1)',
                        borderRadius: '12px',
                        border: '1px solid rgba(22, 163, 74, 0.2)'
                    }}>
                        {success}
                    </div>
                )}

                {/* Profile Card */}
                <Card className="shiny-card" style={{ border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
                    {/* Profile Header */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1.5rem',
                        paddingBottom: '1.5rem',
                        borderBottom: '1px solid var(--border-color)',
                        marginBottom: '1.5rem'
                    }}>
                        <div className="shiny-avatar" style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '2rem',
                            fontWeight: 600,
                            flexShrink: 0
                        }}>
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2 style={{ margin: '0 0 0.25rem 0', fontSize: '1.5rem' }}>{user.name}</h2>
                            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{user.email}</p>
                            <span style={{
                                display: 'inline-block',
                                marginTop: '0.5rem',
                                padding: '0.25rem 0.75rem',
                                background: user.role === 'admin' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #10b981, #059669)',
                                color: 'white',
                                borderRadius: '20px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                textTransform: 'uppercase'
                            }}>
                                {user.role || 'Customer'}
                            </span>
                        </div>
                    </div>

                    {/* Profile Details */}
                    {!isEditing ? (
                        <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                            <div style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                background: 'var(--background-color)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <div style={{ color: 'var(--primary-color)' }}><UserIcon /></div>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{t('name') || 'Full Name'}</span>
                                </div>
                                <div style={{ fontWeight: 600, fontSize: '1rem' }}>{user.name || 'Not set'}</div>
                            </div>

                            <div style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                background: 'var(--background-color)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <div style={{ color: 'var(--primary-color)' }}><MailIcon /></div>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{t('email') || 'Email'}</span>
                                </div>
                                <div style={{ fontWeight: 600, fontSize: '1rem' }}>{user.email}</div>
                            </div>

                            <div style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                background: 'var(--background-color)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <div style={{ color: 'var(--primary-color)' }}><PhoneIcon /></div>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{t('phone') || 'Phone'}</span>
                                </div>
                                <div style={{ fontWeight: 600, fontSize: '1rem' }}>{user.phone || 'Not set'}</div>
                            </div>

                            <div style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                background: 'var(--background-color)',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <div style={{ color: 'var(--primary-color)' }}><LockIcon /></div>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{t('password') || 'Password'}</span>
                                </div>
                                <div style={{ fontWeight: 600, fontSize: '1rem' }}>••••••••</div>
                            </div>
                        </div>
                    ) : (
                        /* Edit Form */
                        <form onSubmit={handleSubmit}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                marginBottom: '1.5rem'
                            }}>
                                <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <EditIcon /> {t('editProfile') || 'Edit Profile'}
                                </h3>
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        color: 'var(--text-secondary)',
                                        padding: '0.5rem'
                                    }}
                                >
                                    <XIcon />
                                </button>
                            </div>

                            {/* Name Input */}
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>
                                    {t('name') || 'Full Name'}
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                                        <UserIcon />
                                    </div>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '0.875rem 1rem 0.875rem 3rem',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border-color)',
                                            fontSize: '1rem',
                                            background: 'var(--background-color)',
                                            color: 'var(--text-primary)',
                                            transition: 'border-color 0.2s'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Email (Read-only) */}
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>
                                    {t('email') || 'Email'} <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>({t('cannotChange') || 'cannot be changed'})</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                                        <MailIcon />
                                    </div>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        readOnly
                                        style={{
                                            width: '100%',
                                            padding: '0.875rem 1rem 0.875rem 3rem',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border-color)',
                                            fontSize: '1rem',
                                            background: 'var(--surface-color)',
                                            color: 'var(--text-secondary)',
                                            cursor: 'not-allowed'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Phone Input */}
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>
                                    {t('phone') || 'Phone'}
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                                        <PhoneIcon />
                                    </div>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        style={{
                                            width: '100%',
                                            padding: '0.875rem 1rem 0.875rem 3rem',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border-color)',
                                            fontSize: '1rem',
                                            background: 'var(--background-color)',
                                            color: 'var(--text-primary)',
                                            transition: 'border-color 0.2s'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.9rem' }}>
                                    {t('newPassword') || 'New Password'} <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>({t('leaveBlank') || 'leave blank to keep current'})</span>
                                </label>
                                <div style={{ position: 'relative' }}>
                                    <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}>
                                        <LockIcon />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="••••••••"
                                        style={{
                                            width: '100%',
                                            padding: '0.875rem 3rem 0.875rem 3rem',
                                            borderRadius: '10px',
                                            border: '1px solid var(--border-color)',
                                            fontSize: '1rem',
                                            background: 'var(--background-color)',
                                            color: 'var(--text-primary)',
                                            transition: 'border-color 0.2s'
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{
                                            position: 'absolute',
                                            right: '1rem',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            color: 'var(--text-secondary)'
                                        }}
                                    >
                                        {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Button
                                    type="button"
                                    onClick={handleCancel}
                                    style={{
                                        flex: 1,
                                        background: 'transparent',
                                        border: '1px solid var(--border-color)',
                                        color: 'var(--text-primary)'
                                    }}
                                >
                                    {t('cancel') || 'Cancel'}
                                </Button>
                                <Button
                                    type="submit"
                                    loading={loading}
                                    style={{ flex: 1 }}
                                >
                                    {t('saveChanges') || 'Save Changes'}
                                </Button>
                            </div>
                        </form>
                    )}
                </Card>

                {/* Quick Links */}
                <div className="profile-quick-links" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                    <Link to="/orders" style={{ textDecoration: 'none' }}>
                        <Card style={{
                            border: '1px solid var(--border-color)',
                            textAlign: 'center',
                            padding: '1.5rem',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '';
                            }}
                        >
                            <div className="shiny-avatar" style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 0.75rem'
                            }}>
                                <ShoppingBagIcon />
                            </div>
                            <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t('myOrders') || 'My Orders'}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t('viewOrders') || 'View your orders'}</div>
                        </Card>
                    </Link>

                    <Link to="/settings" style={{ textDecoration: 'none' }}>
                        <Card style={{
                            border: '1px solid var(--border-color)',
                            textAlign: 'center',
                            padding: '1.5rem',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '';
                            }}
                        >
                            <div style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #10b981, #059669)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 0.75rem',
                                color: 'white'
                            }}>
                                <SettingsIcon />
                            </div>
                            <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t('settings') || 'Settings'}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t('manageSettings') || 'Manage settings'}</div>
                        </Card>
                    </Link>

                    <Link to="/cart" style={{ textDecoration: 'none' }}>
                        <Card style={{
                            border: '1px solid var(--border-color)',
                            textAlign: 'center',
                            padding: '1.5rem',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '';
                            }}
                        >
                            <div style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 0.75rem',
                                color: 'white'
                            }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="9" cy="21" r="1"></circle>
                                    <circle cx="20" cy="21" r="1"></circle>
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                                </svg>
                            </div>
                            <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{t('cart') || 'My Cart'}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{t('viewCart') || 'View your cart'}</div>
                        </Card>
                    </Link>
                </div>
            </div>

            {/* Responsive Styles Injection */}
            <style>
                {`
                        @media (max-width: 700px) {
                            /* Prevent Overflow */
                            body {
                                overflow-x: hidden;
                            }
                            
                            .container {
                                width: 95% !important; 
                                padding: 1.5rem 0 !important;
                            }

                            /* Compact Profile Header */
                            .shiny-card > div:first-child {
                                flex-direction: column !important;
                                text-align: center !important;
                                gap: 1rem !important;
                                padding-bottom: 1rem !important;
                                margin-bottom: 1rem !important;
                            }
                            
                            /* Resize Avatar */
                            .shiny-avatar {
                                width: 70px !important;
                                height: 70px !important;
                                font-size: 1.5rem !important;
                                margin-bottom: 0.5rem !important;
                            }
                            
                            .shiny-card h2 {
                                font-size: 1.3rem !important;
                            }
                            
                            /* Stack Quick Links */
                            .profile-quick-links {
                                grid-template-columns: 1fr !important;
                                gap: 0.8rem !important;
                            }

                            /* Compact Cards */
                            .profile-grid {
                                grid-template-columns: 1fr !important;
                                gap: 0.8rem !important;
                            }
                            
                            .profile-grid > div {
                                padding: 0.8rem !important;
                            }
                        }
                    `}
            </style>
        </div>
    );
};

export default Profile;
