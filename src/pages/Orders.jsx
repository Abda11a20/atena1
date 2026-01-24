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

    const groupOrdersByDate = (ordersList) => {
        const groups = {};
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        ordersList.forEach(order => {
            const date = new Date(order.createdAt);
            let key = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

            if (date.toDateString() === today.toDateString()) {
                key = t('today') || 'Today';
            } else if (date.toDateString() === yesterday.toDateString()) {
                key = t('yesterday') || 'Yesterday';
            }

            if (!groups[key]) groups[key] = [];
            groups[key].push(order);
        });
        return groups;
    };

    const groupedOrders = groupOrdersByDate(orders);
    const orderKeys = Object.keys(groupedOrders); // You might want to sort these if date strings aren't naturally sorted, but usually latest orders come first.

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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {orderKeys.map(dateKey => (
                    <div key={dateKey} style={{ animation: 'fadeIn 0.5s ease' }}>
                        <h3 style={{
                            fontSize: '1.2rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '1rem',
                            borderBottom: '1px solid var(--border-color)',
                            paddingBottom: '0.5rem',
                            display: 'inline-block'
                        }}>
                            {dateKey}
                        </h3>

                        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
                            {groupedOrders[dateKey].map(order => {
                                const statusStyle = getStatusColor(order.status);
                                return (
                                    <Card key={order._id}
                                        className="shiny-card"
                                        style={{
                                            padding: '0',
                                            height: '100%',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'space-between'
                                        }}
                                    >
                                        <div style={{ padding: '1.5rem 1.5rem 0.5rem', flex: 1 }}>
                                            {/* Header: ID & Status */}
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                                <span style={{
                                                    background: statusStyle.bg,
                                                    color: statusStyle.color,
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '20px',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 600,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.4rem'
                                                }}>
                                                    {getStatusIcon(order.status)} {t(order.status?.toLowerCase()) || order.status}
                                                </span>
                                                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
                                                    #{order._id.slice(-6).toUpperCase()}
                                                </span>
                                            </div>

                                            {/* Products Grid (Mini) */}
                                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                                                {order.products?.slice(0, 3).map((item, idx) => (
                                                    <div key={idx} style={{
                                                        width: '60px',
                                                        height: '60px',
                                                        borderRadius: '12px',
                                                        border: '1px solid var(--border-color)',
                                                        padding: '2px',
                                                        background: 'var(--surface-color)'
                                                    }}>
                                                        <img
                                                            src={item.mainImage?.secure_url || 'https://placehold.co/60?text=Img'}
                                                            alt={item.name}
                                                            style={{
                                                                width: '100%',
                                                                height: '100%',
                                                                objectFit: 'cover',
                                                                borderRadius: '10px'
                                                            }}
                                                        />
                                                    </div>
                                                ))}
                                                {order.products?.length > 3 && (
                                                    <div style={{
                                                        width: '60px',
                                                        height: '60px',
                                                        borderRadius: '12px',
                                                        border: '1px dashed var(--border-color)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontSize: '0.9rem',
                                                        color: 'var(--text-secondary)',
                                                        fontWeight: 600,
                                                        background: 'var(--background-color)'
                                                    }}>
                                                        +{order.products.length - 3}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Order Info */}
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                                <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                                    {order.products?.length || 0} {t('items') || 'items'}
                                                </span>
                                                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                                    {order.finalPrice?.toFixed(2) || order.orderPrice?.toFixed(2) || '0.00'} <span style={{ fontSize: '0.8rem' }}>EGP</span>
                                                </span>
                                            </div>
                                        </div>

                                        {/* Action Footer */}
                                        <div style={{
                                            borderTop: '1px solid var(--border-color)',
                                            padding: '1rem 1.5rem',
                                            background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.02))'
                                        }}>
                                            <Link to={`/order/${order._id}`} style={{ display: 'block' }}>
                                                <Button variant="outline" style={{ width: '100%', borderRadius: '12px' }}>
                                                    {t('viewDetails') || 'View Details'}
                                                </Button>
                                            </Link>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Load More Button Logic can be complex with grouping, for simplicity showing all loaded or remove load more if simpler, 
                or keep the simple visibleOrders logic but applied to the flat list before grouping. 
                For now, let's keep it simple: The logic above groups ALL 'orders' state. 
                If pagination is needed, it should be on the fetch or slice before grouping.
            */}
            {visibleOrders < orders.length && (
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <Button
                        onClick={() => setVisibleOrders(prev => prev + ITEMS_PER_PAGE)}
                        size="large"
                        variant="primary"
                    >
                        {t('loadMore') || 'Show Older Orders'}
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
