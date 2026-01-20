import React, { useState } from 'react';
import api from '../../services/api';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useTranslation } from 'react-i18next';

const GlobalDiscount = () => {
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);
    const [removing, setRemoving] = useState(false);
    const [formData, setFormData] = useState({
        discount: '',
        discountType: 'percentage'
    });
    const [message, setMessage] = useState('');

    const handleApplyDiscount = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        try {
            await api.put('/products/discount', {
                discount: Number(formData.discount),
                discountType: formData.discountType
            });
            setMessage(t('discountApplied') || '✅ Global discount applied to all products!');
            setFormData({ discount: '', discountType: 'percentage' });
        } catch (error) {
            setMessage('❌ ' + (error.response?.data?.message || 'Failed to apply discount'));
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveDiscount = async () => {
        if (!window.confirm(t('confirmRemoveDiscount') || 'Are you sure you want to remove discount from all products?')) {
            return;
        }
        setRemoving(true);
        setMessage('');
        try {
            await api.delete('/products/discount');
            setMessage(t('discountRemoved') || '✅ Global discount removed from all products!');
        } catch (error) {
            setMessage('❌ ' + (error.response?.data?.message || 'Failed to remove discount'));
        } finally {
            setRemoving(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '500px' }}>
            <h1 style={{ marginBottom: '2rem' }}>{t('globalDiscount') || 'Global Discount'}</h1>

            <Card style={{ marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1rem' }}>{t('applyDiscount') || 'Apply Discount to All Products'}</h3>

                {message && (
                    <div style={{
                        padding: '1rem',
                        marginBottom: '1rem',
                        borderRadius: 'var(--radius-md)',
                        background: message.includes('✅') ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        color: message.includes('✅') ? 'var(--success-color)' : 'var(--error-color)'
                    }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleApplyDiscount}>
                    <Input
                        label={t('discountValue') || 'Discount Value'}
                        type="number"
                        value={formData.discount}
                        onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                        required
                        placeholder="e.g., 10"
                    />

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('discountType') || 'Discount Type'}</label>
                        <select
                            value={formData.discountType}
                            onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
                        >
                            <option value="percentage">{t('percentage') || 'Percentage (%)'}</option>
                            <option value="fixed_amount">{t('fixedAmount') || 'Fixed Amount (EGP)'}</option>
                        </select>
                    </div>

                    <Button type="submit" loading={loading} style={{ width: '100%' }}>
                        {t('applyToAll') || 'Apply to All Products'}
                    </Button>
                </form>
            </Card>

            <Card>
                <h3 style={{ marginBottom: '1rem', color: 'var(--error-color)' }}>{t('removeDiscount') || 'Remove All Discounts'}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {t('removeDiscountDesc') || 'This will reset prices to original values for all products.'}
                </p>
                <Button
                    variant="danger"
                    onClick={handleRemoveDiscount}
                    loading={removing}
                    style={{ width: '100%' }}
                >
                    {t('removeAllDiscounts') || 'Remove All Discounts'}
                </Button>
            </Card>
        </div>
    );
};

export default GlobalDiscount;
