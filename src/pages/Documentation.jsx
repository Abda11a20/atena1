import React from 'react';
import { useTranslation } from 'react-i18next';
import Card from '../components/common/Card';

const Documentation = () => {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'ar';

    const sections = [
        {
            title: '🏗️ Project Structure',
            titleAr: '🏗️ هيكل المشروع',
            content: `
src/
├── components/common/   # Button, Card, Input, Loading, SearchInput
├── context/             # AuthContext, CartContext
├── pages/               # Home, Login, Signup, Cart, Orders, etc.
│   └── admin/           # AdminDashboard, ProductForm, etc.
├── services/api.js      # Axios configuration
├── i18n/                # Internationalization
└── App.jsx              # Routing
            `
        },
        {
            title: '📚 Libraries',
            titleAr: '📚 المكتبات',
            items: [
                { name: 'React 19', desc: 'UI Library' },
                { name: 'React Router 7', desc: 'Routing' },
                { name: 'Axios', desc: 'HTTP Client' },
                { name: 'i18next', desc: 'i18n (AR/EN)' },
                { name: 'Vite', desc: 'Build Tool' }
            ]
        },
        {
            title: '📄 Pages',
            titleAr: '📄 الصفحات',
            items: [
                { name: 'Home', path: '/' },
                { name: 'ProductDetails', path: '/product/:id' },
                { name: 'Cart', path: '/cart' },
                { name: 'Checkout', path: '/checkout' },
                { name: 'Orders', path: '/orders' },
                { name: 'Profile', path: '/profile' },
                { name: 'Login/Signup', path: '/login, /signup' },
                { name: 'Admin', path: '/admin/*' }
            ]
        }
    ];

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '900px' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '2rem', background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Atena Documentation
            </h1>

            {sections.map((section, idx) => (
                <Card key={idx} style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>
                        {isRTL ? section.titleAr : section.title}
                    </h2>

                    {section.content && (
                        <pre style={{ background: 'var(--background-color)', padding: '1rem', borderRadius: 'var(--radius-md)', overflow: 'auto', fontSize: '0.85rem', direction: 'ltr' }}>
                            {section.content}
                        </pre>
                    )}

                    {section.items && (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <tbody>
                                {section.items.map((item, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '0.5rem', fontFamily: 'monospace' }}>{item.name}</td>
                                        <td style={{ padding: '0.5rem', color: 'var(--secondary-color)' }}>{item.path || item.desc}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </Card>
            ))}
        </div>
    );
};

export default Documentation;
