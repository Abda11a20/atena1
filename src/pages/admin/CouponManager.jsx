import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useTranslation } from 'react-i18next';

const CouponManager = () => {
    const { t } = useTranslation();
    const [coupons, setCoupons] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        code: '',
        discountAmount: '',
        discountType: 'percentage',
        fromDate: '',
        toDate: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCoupons();
    }, []);

    const fetchCoupons = async () => {
        try {
            const { data } = await api.get('/coupon/');
            setCoupons(data.data || data.coupons || data || []);
        } catch (error) {
            console.error(error);
        }
    };

    const resetForm = () => {
        setFormData({ code: '', discountAmount: '', discountType: 'percentage', fromDate: '', toDate: '' });
        setEditingId(null);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (editingId) {
                await api.put(`/coupon/update/${editingId}`, formData);
            } else {
                await api.post('/coupon/create', formData);
            }
            resetForm();
            fetchCoupons();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to save coupon');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (coupon) => {
        setEditingId(coupon._id);
        setFormData({
            code: coupon.code,
            discountAmount: coupon.discountAmount,
            discountType: coupon.discountType || 'percentage',
            fromDate: coupon.fromDate?.split('T')[0] || '',
            toDate: coupon.toDate?.split('T')[0] || ''
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm(t('confirmDelete') || "Delete coupon?")) return;
        try {
            await api.delete(`/coupon/${id}`);
            fetchCoupons();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete coupon');
        }
    };

    const isExpired = (toDate) => new Date(toDate) < new Date();
    const isActive = (fromDate, toDate) => {
        const now = new Date();
        return new Date(fromDate) <= now && now <= new Date(toDate);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        return new Date(dateStr).toLocaleDateString();
    };

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '900px' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <h1>{t('manageCoupons') || 'Manage Coupons'}</h1>
                {!showForm && (
                    <Button onClick={() => setShowForm(true)}>
                        {t('addCoupon') || 'Add Coupon'}
                    </Button>
                )}
            </div>

            {showForm && (
                <Card style={{ marginBottom: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>
                        {editingId ? (t('editCoupon') || 'Edit Coupon') : (t('addCoupon') || 'Add Coupon')}
                    </h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <Input
                                label={t('couponCode') || 'Coupon Code'}
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                required
                                placeholder="e.g., WELCOME10"
                            />
                            <Input
                                label={t('discountAmount') || 'Discount Amount'}
                                type="number"
                                value={formData.discountAmount}
                                onChange={(e) => setFormData({ ...formData, discountAmount: e.target.value })}
                                required
                            />
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                    {t('discountType') || 'Discount Type'}
                                </label>
                                <select
                                    value={formData.discountType}
                                    onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                                    style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
                                >
                                    <option value="percentage">{t('percentage') || 'Percentage (%)'}</option>
                                    <option value="fixed_amount">{t('fixedAmount') || 'Fixed Amount (EGP)'}</option>
                                </select>
                            </div>
                            <div></div>
                            <Input
                                label={t('fromDate') || 'Valid From'}
                                type="date"
                                value={formData.fromDate}
                                onChange={(e) => setFormData({ ...formData, fromDate: e.target.value })}
                                required
                            />
                            <Input
                                label={t('toDate') || 'Valid Until'}
                                type="date"
                                value={formData.toDate}
                                onChange={(e) => setFormData({ ...formData, toDate: e.target.value })}
                                required
                            />
                        </div>
                        <div className="flex" style={{ gap: '1rem', marginTop: '1rem' }}>
                            <Button type="submit" loading={loading}>
                                {editingId ? (t('saveChanges') || 'Save Changes') : (t('createCoupon') || 'Create Coupon')}
                            </Button>
                            <Button type="button" variant="outline" onClick={resetForm}>
                                {t('cancel') || 'Cancel'}
                            </Button>
                        </div>
                    </form>
                </Card>
            )}

            {coupons.length === 0 ? (
                <Card style={{ textAlign: 'center', padding: '3rem' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>{t('noCoupons') || 'No coupons found'}</p>
                </Card>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border-color)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem 0.5rem' }}>{t('code') || 'Code'}</th>
                                <th style={{ padding: '1rem 0.5rem' }}>{t('discount') || 'Discount'}</th>
                                <th style={{ padding: '1rem 0.5rem' }}>{t('validity') || 'Validity'}</th>
                                <th style={{ padding: '1rem 0.5rem' }}>{t('status') || 'Status'}</th>
                                <th style={{ padding: '1rem 0.5rem' }}>{t('actions') || 'Actions'}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {coupons.map(coupon => (
                                <tr key={coupon._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1rem 0.5rem', fontWeight: 'bold', fontFamily: 'monospace' }}>
                                        {coupon.code}
                                    </td>
                                    <td style={{ padding: '1rem 0.5rem' }}>
                                        {coupon.discountAmount}{coupon.discountType === 'percentage' ? '%' : ' EGP'}
                                    </td>
                                    <td style={{ padding: '1rem 0.5rem', fontSize: '0.9rem' }}>
                                        {formatDate(coupon.fromDate)} - {formatDate(coupon.toDate)}
                                    </td>
                                    <td style={{ padding: '1rem 0.5rem' }}>
                                        {isExpired(coupon.toDate) ? (
                                            <span style={{ color: 'var(--error-color)', fontSize: '0.85rem' }}>⛔ {t('expired') || 'Expired'}</span>
                                        ) : isActive(coupon.fromDate, coupon.toDate) ? (
                                            <span style={{ color: 'var(--success-color)', fontSize: '0.85rem' }}>✅ {t('active') || 'Active'}</span>
                                        ) : (
                                            <span style={{ color: 'var(--warning-color)', fontSize: '0.85rem' }}>⏳ {t('upcoming') || 'Upcoming'}</span>
                                        )}
                                    </td>
                                    <td style={{ padding: '1rem 0.5rem' }}>
                                        <div className="flex" style={{ gap: '0.5rem' }}>
                                            <Button variant="outline" size="sm" onClick={() => handleEdit(coupon)}>
                                                {t('edit') || 'Edit'}
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handleDelete(coupon._id)}
                                            >
                                                {t('delete') || 'Delete'}
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default CouponManager;
