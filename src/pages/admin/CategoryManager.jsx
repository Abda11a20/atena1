import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useTranslation } from 'react-i18next';

const CategoryManager = () => {
    const { t } = useTranslation();
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState('');
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editingName, setEditingName] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            // Try with size parameter (common in ApiFeature)
            const { data } = await api.get('/category/?size=50');
            // Handle different response structures
            const catData = data.data || data.categories || data || [];
            // Filter to only include valid categories with _id
            const validCategories = Array.isArray(catData) ? catData.filter(c => c && c._id) : [];
            setCategories(validCategories);
            console.log('Fetched categories:', validCategories);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newCategory.trim()) return;
        setLoading(true);
        try {
            const response = await api.post('/category/add', { name: newCategory });
            console.log('Add category response:', response.data);

            // Add the new category directly to state
            const newCat = response.data.data || response.data.category;
            if (newCat && newCat._id) {
                setCategories(prev => [...prev, newCat]);
            } else {
                // If the response doesn't include the category data, create one from the name
                // This is a fallback - ideally the backend should return the created category
                const tempCategory = {
                    _id: Date.now().toString(), // Temporary ID
                    name: newCategory
                };
                setCategories(prev => [...prev, tempCategory]);
                // Also try to fetch to get the real ID
                await fetchCategories();
            }

            setNewCategory('');
            alert(t('categoryAdded') || 'Category added successfully!');
        } catch (error) {
            console.error('Failed to add category:', error);
            alert(error.response?.data?.message || 'Failed to add category');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm(t('confirmDeleteCategory') || "Delete category?")) return;
        try {
            await api.delete(`/category/${id}`);
            fetchCategories();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete category');
        }
    };

    const startEdit = (cat) => {
        setEditingId(cat._id);
        setEditingName(cat.name);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditingName('');
    };

    const handleUpdate = async () => {
        if (!editingName.trim()) return;
        setSaving(true);
        try {
            await api.put(`/category/update/${editingId}`, { name: editingName });
            setEditingId(null);
            setEditingName('');
            fetchCategories();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update category');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '2rem' }}>{t('manageCategories') || 'Manage Categories'}</h1>

            <Card style={{ marginBottom: '2rem' }}>
                <form onSubmit={handleAdd} className="flex" style={{ gap: '1rem', alignItems: 'flex-end' }}>
                    <Input
                        label={t('newCategoryName') || 'New Category Name'}
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        style={{ marginBottom: 0, flexGrow: 1 }}
                        placeholder={t('enterCategoryName') || 'Enter category name'}
                    />
                    <Button type="submit" loading={loading}>{t('add') || 'Add'}</Button>
                </form>
            </Card>

            {categories.length === 0 ? (
                <Card style={{ textAlign: 'center', padding: '2rem' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>{t('noCategories') || 'No categories found'}</p>
                </Card>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {categories.map(cat => (
                        <Card key={cat._id} style={{ padding: '1rem' }}>
                            {editingId === cat._id ? (
                                <div className="flex" style={{ gap: '0.75rem', alignItems: 'center' }}>
                                    <Input
                                        value={editingName}
                                        onChange={(e) => setEditingName(e.target.value)}
                                        style={{ marginBottom: 0, flexGrow: 1 }}
                                    />
                                    <Button size="sm" onClick={handleUpdate} loading={saving}>
                                        {t('save') || 'Save'}
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={cancelEdit}>
                                        {t('cancel') || 'Cancel'}
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex justify-between items-center">
                                    <div>
                                        <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{cat.name}</span>
                                        {cat.products?.length > 0 && (
                                            <span style={{ marginLeft: '0.75rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                                ({cat.products.length} {t('products') || 'products'})
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex" style={{ gap: '0.5rem' }}>
                                        <Button variant="outline" size="sm" onClick={() => startEdit(cat)}>
                                            {t('edit') || 'Edit'}
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(cat._id)}
                                            style={{ color: 'var(--error-color)', borderColor: 'var(--error-color)' }}
                                        >
                                            {t('delete') || 'Delete'}
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryManager;
