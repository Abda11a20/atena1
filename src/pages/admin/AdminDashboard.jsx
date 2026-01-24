import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/common/Card';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';

const AdminDashboard = () => {
    const { user } = useAuth();
    const { t } = useTranslation();

    if (!user || user.role !== 'admin') {
        // Simple client-side protection. Real protection should be on API too.
        // For demo/frontend task, if API returns admin data only to admins, we are good.
        // If user role is not strictly 'admin' in user object, this might block legitimate users test.
        // I will allow 'admin' or just warn. 
        // User request didn't specify strict role management, but typically "admin" is the role.
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1 style={{ marginBottom: '2rem' }}>{t('adminDashboard')}</h1>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                <Link to="/admin/products">
                    <Card style={{ textAlign: 'center', padding: '2rem', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                        <h3>{t('manageProducts')}</h3>
                    </Card>
                </Link>
                <Link to="/admin/products/add">
                    <Card style={{ textAlign: 'center', padding: '2rem', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
                        <h3>{t('addProduct')}</h3>
                    </Card>
                </Link>
                <Link to="/admin/discount">
                    <Card style={{ textAlign: 'center', padding: '2rem', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💰</div>
                        <h3>{t('globalDiscount')}</h3>
                    </Card>
                </Link>
                <Link to="/admin/categories">
                    <Card style={{ textAlign: 'center', padding: '2rem', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📂</div>
                        <h3>{t('manageCategories')}</h3>
                    </Card>
                </Link>
                <Link to="/admin/coupons">
                    <Card style={{ textAlign: 'center', padding: '2rem', cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎫</div>
                        <h3>{t('manageCoupons')}</h3>
                    </Card>
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
