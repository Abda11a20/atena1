import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const OrderDetails = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user && id) fetchOrder();
    }, [user, id]);

    const fetchOrder = async () => {
        try {
            const { data } = await api.get(`/order/${id}`);
            setOrder(data.data || data.order || data);
        } catch (error) {
            console.error("Failed to fetch order", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const statusLower = status?.toLowerCase() || 'pending';
        switch (statusLower) {
            case 'delivered': return { bg: '#dcfce7', color: '#166534' };
            case 'shipped':
            case 'processing': return { bg: '#dbeafe', color: '#1e40af' };
            case 'canceled':
            case 'refunded': return { bg: '#fecaca', color: '#991b1b' };
            default: return { bg: '#fef3c7', color: '#92400e' };
        }
    };

    if (!user) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h2>{t('pleaseLogin') || 'Please login to view order'}</h2>
                <Link to="/login">
                    <Button style={{ marginTop: '1rem' }}>{t('login') || 'Login'}</Button>
                </Link>
            </div>
        );
    }

    if (loading) {
        return <div className="container" style={{ padding: '2rem' }}>{t('loading') || 'Loading...'}</div>;
    }

    if (!order) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                <h2>{t('orderNotFound') || 'Order not found'}</h2>
                <Link to="/orders">
                    <Button variant="outline" style={{ marginTop: '1rem' }}>{t('backToOrders') || 'Back to Orders'}</Button>
                </Link>
            </div>
        );
    }

    const statusStyle = getStatusColor(order.status);

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className="flex items-center" style={{ gap: '1rem', marginBottom: '2rem' }}>
                <Button variant="outline" size="sm" onClick={() => navigate('/orders')}>
                    ← {t('back') || 'Back'}
                </Button>
                <h1 style={{ margin: 0 }}>{t('orderDetails') || 'Order Details'}</h1>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr 350px', gap: '2rem', alignItems: 'start' }}>
                {/* Order Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Status Card */}
                    <Card>
                        <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                                    {t('orderNumber') || 'Order Number'}
                                </div>
                                <div style={{ fontWeight: 'bold', fontFamily: 'monospace' }}>
                                    #{order._id.slice(-8).toUpperCase()}
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>
                            <div style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '1rem',
                                background: statusStyle.bg,
                                color: statusStyle.color,
                                fontWeight: 500
                            }}>
                                {order.status || 'Pending'}
                            </div>
                        </div>
                    </Card>

                    {/* Products */}
                    <Card>
                        <h3 style={{ marginBottom: '1rem' }}>{t('products') || 'Products'}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {order.products?.map((item, idx) => (
                                <div key={idx} className="flex" style={{ gap: '1rem', paddingBottom: '1rem', borderBottom: idx < order.products.length - 1 ? '1px solid var(--border-color)' : 'none' }}>
                                    <img
                                        src={item.mainImage?.secure_url || 'https://placehold.co/80?text=Img'}
                                        alt={item.name}
                                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                                    />
                                    <div style={{ flexGrow: 1 }}>
                                        <div style={{ fontWeight: 500, textTransform: 'capitalize', marginBottom: '0.25rem' }}>{item.name}</div>
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                            {t('qty') || 'Qty'}: {item.quantity}
                                        </div>
                                        {item.discount > 0 && (
                                            <div style={{ fontSize: '0.85rem', color: 'var(--success-color)' }}>
                                                -{item.discount}% {t('off') || 'off'}
                                            </div>
                                        )}
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontWeight: 'bold' }}>{(item.finalPrice * item.quantity).toFixed(2)} EGP</div>
                                        {item.discount > 0 && (
                                            <div style={{ fontSize: '0.85rem', textDecoration: 'line-through', color: 'var(--text-secondary)' }}>
                                                {(item.price * item.quantity).toFixed(2)} EGP
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Shipping Address */}
                    <Card>
                        <h3 style={{ marginBottom: '1rem' }}>{t('shippingInfo') || 'Shipping Information'}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div>
                                <span style={{ color: 'var(--text-secondary)' }}>{t('phone') || 'Phone'}: </span>
                                <span>{order.address?.phone}</span>
                            </div>
                            <div>
                                <span style={{ color: 'var(--text-secondary)' }}>{t('address') || 'Address'}: </span>
                                <span>{order.address?.street}</span>
                            </div>
                            <div>
                                <span style={{ color: 'var(--text-secondary)' }}>{t('paymentMethod') || 'Payment'}: </span>
                                <span style={{ textTransform: 'capitalize' }}>{order.paymentMethod || 'Cash on Delivery'}</span>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Order Summary */}
                <Card style={{ position: 'sticky', top: '100px' }}>
                    <h3 style={{ marginBottom: '1rem' }}>{t('orderSummary') || 'Order Summary'}</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)' }}>{t('subtotal') || 'Subtotal'}</span>
                            <span>{order.orderPrice?.toFixed(2) || '0.00'} EGP</span>
                        </div>

                        {order.coupon?.code && (
                            <div className="flex justify-between" style={{ color: 'var(--success-color)' }}>
                                <span>🎫 {order.coupon.code}</span>
                                <span>-{order.coupon.discount}%</span>
                            </div>
                        )}

                        <div className="flex justify-between">
                            <span style={{ color: 'var(--text-secondary)' }}>{t('shipping') || 'Shipping'}</span>
                            <span style={{ color: 'var(--success-color)' }}>{t('free') || 'Free'}</span>
                        </div>

                        <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)' }} />

                        <div className="flex justify-between" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                            <span>{t('total') || 'Total'}</span>
                            <span style={{ color: 'var(--primary-color)' }}>
                                {order.finalPrice?.toFixed(2) || order.orderPrice?.toFixed(2) || '0.00'} EGP
                            </span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default OrderDetails;
