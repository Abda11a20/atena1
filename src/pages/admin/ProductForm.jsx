import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ProductForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);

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
        images: []
    });

    useEffect(() => {
        fetchCategories();
    }, []);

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
        setFormData({ ...formData, images: files });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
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

            // Append multiple images
            formData.images.forEach((file) => {
                data.append('Images', file);
            });

            await api.post('/products/add', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert(t('productAdded') || 'Product added successfully');
            navigate('/admin/products');
        } catch (error) {
            console.error(error);
            alert('Failed to add product: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '700px' }}>
            <Card>
                <h2 style={{ marginBottom: '1.5rem' }}>{t('addProduct') || 'Add New Product'}</h2>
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
                            placeholder="S, M, L, XL"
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
                            label={t('discount') || 'Discount (optional)'}
                            type="number"
                            value={formData.discount}
                            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                            placeholder="0"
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

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>{t('images') || 'Images (max 5)'}</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            style={{ width: '100%' }}
                        />
                        {formData.images.length > 0 && (
                            <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                {formData.images.length} file(s) selected
                            </div>
                        )}
                    </div>

                    <Button type="submit" loading={loading} style={{ width: '100%' }}>
                        {t('addProduct') || 'Add Product'}
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default ProductForm;
