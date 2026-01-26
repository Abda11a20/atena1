import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LogoLoader from '../../components/common/LogoLoader';

const ProductList = () => {
    const { t } = useTranslation();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(null);
    const [visibleProducts, setVisibleProducts] = useState(10);
    const ITEMS_PER_PAGE = 10;

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/products/');
            setProducts(data.data || data.products || data || []);
        } catch (error) {
            console.error("Failed to fetch products", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (productId) => {
        if (!window.confirm(t('confirmDelete') || 'Are you sure you want to delete this product?')) {
            return;
        }
        setDeleting(productId);
        try {
            await api.delete(`/products/delete/${productId}`);
            setProducts(products.filter(p => p._id !== productId));
            alert(t('productDeleted') || 'Product deleted successfully');
        } catch (error) {
            alert('Failed to delete: ' + (error.response?.data?.message || error.message));
        } finally {
            setDeleting(null);
        }
    };

    if (loading) {
        return <div className="container" style={{ height: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><LogoLoader /></div>;
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <h1>{t('manageProducts') || 'Manage Products'}</h1>
                <Link to="/admin/products/add">
                    <Button>{t('addProduct') || 'Add Product'}</Button>
                </Link>
            </div>

            {products.length === 0 ? (
                <Card style={{ textAlign: 'center', padding: '3rem' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>{t('noProducts') || 'No products found'}</p>
                </Card>
            ) : (
                <>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid var(--border-color)', textAlign: 'left' }}>
                                    <th style={{ padding: '1rem 0.5rem' }}>{t('image') || 'Image'}</th>
                                    <th style={{ padding: '1rem 0.5rem' }}>{t('name') || 'Name'}</th>
                                    <th style={{ padding: '1rem 0.5rem' }}>{t('price') || 'Price'}</th>
                                    <th style={{ padding: '1rem 0.5rem' }}>{t('quantity') || 'Qty'}</th>
                                    <th style={{ padding: '1rem 0.5rem' }}>{t('size') || 'Size'}</th>
                                    <th style={{ padding: '1rem 0.5rem' }}>{t('color') || 'Color'}</th>
                                    <th style={{ padding: '1rem 0.5rem' }}>{t('actions') || 'Actions'}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.slice(0, visibleProducts).map(product => (
                                    <tr key={product._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '1rem 0.5rem' }}>
                                            <img
                                                src={product.Images?.[0]?.secure_url || 'https://placehold.co/60x60?text=No+Img'}
                                                alt={product.name}
                                                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                                            />
                                        </td>
                                        <td style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>{product.name}</td>
                                        <td style={{ padding: '1rem 0.5rem' }}>
                                            {product.finalPrice || product.price}
                                            {product.discount > 0 && (
                                                <span style={{ fontSize: '0.75rem', color: 'var(--success-color)', marginLeft: '0.5rem' }}>
                                                    -{product.discount}{product.discountType === 'percentage' ? '%' : ' EGP'}
                                                </span>
                                            )}
                                        </td>
                                        <td style={{ padding: '1rem 0.5rem' }}>{product.quantity}</td>
                                        <td style={{ padding: '1rem 0.5rem' }}>{product.size}</td>
                                        <td style={{ padding: '1rem 0.5rem' }}>{product.color}</td>
                                        <td style={{ padding: '1rem 0.5rem' }}>
                                            <div className="flex" style={{ gap: '0.5rem' }}>
                                                <Link to={`/admin/products/edit/${product._id}`}>
                                                    <Button variant="outline" size="sm">
                                                        {t('edit') || 'Edit'}
                                                    </Button>
                                                </Link>
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => handleDelete(product._id)}
                                                    loading={deleting === product._id}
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

                    {/* Load More Button */}
                    {visibleProducts < products.length && (
                        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                            <Button
                                onClick={() => setVisibleProducts(prev => prev + ITEMS_PER_PAGE)}
                                style={{
                                    padding: '0.75rem 2rem',
                                    background: 'var(--primary-color)',
                                    borderRadius: '25px'
                                }}
                            >
                                {t('loadMore') || 'Load More'} ({products.length - visibleProducts} {t('remaining') || 'remaining'})
                            </Button>
                        </div>
                    )}

                    {/* Showing count */}
                    <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {t('showing') || 'Showing'} {Math.min(visibleProducts, products.length)} {t('of') || 'of'} {products.length} {t('products') || 'products'}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductList;
