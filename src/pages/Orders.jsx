import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Orders = () => {
    const { t } = useTranslation();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [visibleOrders, setVisibleOrders] = useState(10);
    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        if (user) fetchOrders();
    }, [user]);

    const fetchOrders = async () => {
        try {
            const { data } = await api.get('/order/');
            setOrders(data.data || data.orders || data || []);
        } catch (error) {
            console.error("Failed to fetch orders", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const statusLower = status?.toLowerCase() || 'pending';
        switch (statusLower) {
            case 'delivered':
                return { bg: '#dcfce7', color: '#166534' };
            case 'shipped':
            case 'processing':
                return { bg: '#dbeafe', color: '#1e40af' };
            case 'canceled':
            case 'refunded':
                return { bg: '#fecaca', color: '#991b1b' };
            default:
                return { bg: '#fef3c7', color: '#92400e' };
        }
    };

    const getStatusIcon = (status) => {
        const statusLower = status?.toLowerCase() || 'pending';
        switch (statusLower) {
            case 'delivered': return '✅';
            case 'shipped': return '🚚';
            case 'processing': return '⏳';
            case 'canceled': return '❌';
            case 'refunded': return '↩️';
            default: return '📦';
        }
    };

    if (!user) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h2>{t('pleaseLogin') || 'Please login to view orders'}</h2>
                <Link to="/login">
                    <Button style={{ marginTop: '1rem' }}>{t('login') || 'Login'}</Button>
                </Link>
            </div>
        );
    }

    if (loading) {
        return <div className="container"><Loading text={t('loading') || 'Loading orders...'} /></div>;
    }

    if (orders.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
                <h2>{t('noOrders') || 'No orders yet'}</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                    {t('startShoppingOrders') || 'Start shopping and your orders will appear here'}
                </p>
                <Link to="/">
                    <Button>{t('browseProducts') || 'Browse Products'}</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1 style={{ marginBottom: '2rem' }}>{t('myOrders') || 'My Orders'}</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {orders.slice(0, visibleOrders).map(order => {
                    const statusStyle = getStatusColor(order.status);

                    return (
                        <Card key={order._id} style={{ padding: '1.5rem' }}>
                            {/* Header */}
                            <div className="flex justify-between items-start" style={{ marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                                <div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                        {t('order') || 'Order'} #{order._id.slice(-8).toUpperCase()}
                                    </div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </div>
                                </div>
                                <div style={{
                                    padding: '0.35rem 0.85rem',
                                    borderRadius: '1rem',
                                    background: statusStyle.bg,
                                    color: statusStyle.color,
                                    fontSize: '0.85rem',
                                    fontWeight: 500,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.35rem'
                                }}>
                                    {getStatusIcon(order.status)} {order.status || 'Pending'}
                                </div>
                            </div>

                            {/* Products Preview */}
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                                {order.products?.slice(0, 4).map((item, idx) => (
                                    <img
                                        key={idx}
                                        src={item.mainImage?.secure_url || 'https://placehold.co/50?text=Img'}
                                        alt={item.name}
                                        style={{
                                            width: '50px',
                                            height: '50px',
                                            objectFit: 'cover',
                                            borderRadius: 'var(--radius-sm)',
                                            border: '1px solid var(--border-color)'
                                        }}
                                    />
                                ))}
                                {order.products?.length > 4 && (
                                    <div style={{
                                        width: '50px',
                                        height: '50px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        background: 'var(--surface-color)',
                                        borderRadius: 'var(--radius-sm)',
                                        border: '1px solid var(--border-color)',
                                        fontSize: '0.85rem',
                                        color: 'var(--text-secondary)'
                                    }}>
                                        +{order.products.length - 4}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="flex justify-between items-center" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                                <div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                        {order.products?.length || 0} {t('items') || 'items'}
                                    </div>
                                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                                        {order.finalPrice?.toFixed(2) || order.orderPrice?.toFixed(2) || '0.00'} EGP
                                    </div>
                                    {order.coupon?.code && (
                                        <div style={{ fontSize: '0.8rem', color: 'var(--success-color)' }}>
                                            🎫 {order.coupon.code}
                                        </div>
                                    )}
                                </div>
                                <Link to={`/order/${order._id}`}>
                                    <Button variant="outline" size="sm">
                                        {t('viewDetails') || 'View Details'}
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    );
                })}
            </div>

            {/* Load More Button */}
            {visibleOrders < orders.length && (
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <Button
                        onClick={() => setVisibleOrders(prev => prev + ITEMS_PER_PAGE)}
                        style={{
                            padding: '0.75rem 2rem',
                            background: 'var(--primary-color)',
                            borderRadius: '25px'
                        }}
                    >
                        {t('loadMore') || 'Load More'} ({orders.length - visibleOrders} {t('remaining') || 'remaining'})
                    </Button>
                </div>
            )}

            {/* Showing count */}
            <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {t('showing') || 'Showing'} {Math.min(visibleOrders, orders.length)} {t('of') || 'of'} {orders.length} {t('orders') || 'orders'}
            </div>
        </div>
    );
};

export default Orders;
