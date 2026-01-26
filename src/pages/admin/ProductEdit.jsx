import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useTranslation } from 'react-i18next';
import LogoLoader from '../../components/common/LogoLoader';

const ProductEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [categories, setCategories] = useState([]);
    const [existingImages, setExistingImages] = useState([]);

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        quantity: '',
        description: '',
        size: '',
        color: '',
        categoryId: '',
        discount: '',
        discountType: 'percentage',
        newImages: []
    });

    useEffect(() => {
        fetchProduct();
        fetchCategories();
    }, [id]);

    const fetchProduct = async () => {
        try {
            const { data } = await api.get(`/products/${id}`);
            const product = data.data || data.product || data;
            setFormData({
                name: product.name || '',
                price: parseFloat(product.price) || '',
                quantity: product.quantity || '',
                description: product.description || '',
                size: product.size || '',
                color: product.color || '',
                categoryId: product.categoryId?._id || product.categoryId || '',
                discount: product.discount || '',
                discountType: product.discountType || 'percentage',
                newImages: []
            });
            setExistingImages(product.Images || []);
        } catch (error) {
            console.error("Failed to fetch product", error);
            alert('Failed to load product');
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const { data } = await api.get('/category/?size=50');
            setCategories(data.data || data.categories || data || []);
        } catch (error) {
            console.error("Failed to fetch categories", error);
        }
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setFormData({ ...formData, newImages: files });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('price', formData.price);
            data.append('quantity', formData.quantity);
            data.append('description', formData.description);
            data.append('size', formData.size);
            data.append('color', formData.color);
            data.append('categoryId', formData.categoryId);

            if (formData.discount) {
                data.append('discount', formData.discount);
                data.append('discountType', formData.discountType);
            }

            formData.newImages.forEach((file) => {
                data.append('Images', file);
            });

            await api.put(`/products/update/${id}`, data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert(t('productUpdated') || 'Product updated successfully');
            navigate('/admin/products');
        } catch (error) {
            console.error(error);
            alert('Failed to update product: ' + (error.response?.data?.message || error.message));
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="container" style={{ height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><LogoLoader /></div>;
    }

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '700px' }}>
            <Card>
                <h2 style={{ marginBottom: '1.5rem' }}>{t('editProduct') || 'Edit Product'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <Input
                            label={t('productName') || 'Product Name'}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <Input
                            label={t('price') || 'Price'}
                            type="number"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            required
                        />
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                        <Input
                            label={t('quantity') || 'Quantity'}
                            type="number"
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            required
                        />
                        <Input
                            label={t('size') || 'Size'}
                            value={formData.size}
                            onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                            required
                        />
                        <Input
                            label={t('color') || 'Color'}
                            value={formData.color}
                            onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                            required
                        />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('category') || 'Category'}</label>
                        <select
                            value={formData.categoryId}
                            onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                            required
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
                        >
                            <option value="">{t('selectCategory') || 'Select Category'}</option>
                            {categories.map(cat => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('description') || 'Description'}</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', minHeight: '100px', fontFamily: 'inherit' }}
                        />
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <Input
                            label={t('discount') || 'Discount'}
                            type="number"
                            value={formData.discount}
                            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                        />
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('discountType') || 'Discount Type'}</label>
                            <select
                                value={formData.discountType}
                                onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
                            >
                                <option value="percentage">{t('percentage') || 'Percentage (%)'}</option>
                                <option value="fixed_amount">{t('fixedAmount') || 'Fixed Amount'}</option>
                            </select>
                        </div>
                    </div>

                    {/* Existing Images */}
                    {existingImages.length > 0 && (
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('currentImages') || 'Current Images'}</label>
                            <div className="flex" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
                                {existingImages.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img.secure_url}
                                        alt={`Product ${idx + 1}`}
                                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('replaceImages') || 'Replace Images (optional)'}</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            style={{ width: '100%' }}
                        />
                        {formData.newImages.length > 0 && (
                            <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                {formData.newImages.length} new file(s) selected
                            </div>
                        )}
                    </div>

                    <div className="flex" style={{ gap: '1rem' }}>
                        <Button type="button" variant="outline" onClick={() => navigate('/admin/products')} style={{ flex: 1 }}>
                            {t('cancel') || 'Cancel'}
                        </Button>
                        <Button type="submit" loading={saving} style={{ flex: 1 }}>
                            {t('saveChanges') || 'Save Changes'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default ProductEdit;
