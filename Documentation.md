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
├── components/          # Reusable UI Components
│   └── common/
│       ├── Button.jsx   # Custom button with variants
│       ├── Card.jsx     # Card container
│       ├── Input.jsx    # Form input with label
│       └── SearchInput.jsx  # Search with suggestions
├── context/             # React Context Providers
│   ├── AuthContext.jsx  # Authentication state
│   └── CartContext.jsx  # Shopping cart state
├── pages/               # Application Pages
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── ForgotPassword.jsx
│   ├── ResetPassword.jsx
│   ├── Profile.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Orders.jsx
│   ├── OrderDetails.jsx
│   └── admin/           # Admin Pages
│       ├── AdminDashboard.jsx
│       ├── ProductForm.jsx
│       ├── ProductList.jsx
│       ├── ProductEdit.jsx
│       ├── CategoryManager.jsx
│       ├── CouponManager.jsx
│       └── GlobalDiscount.jsx
├── services/
│   └── api.js           # Axios API configuration
├── i18n/                # Internationalization
│   └── index.js         # i18n configuration
├── styles/
│   └── global.css       # Global styles
├── App.jsx              # Main app with routing
└── main.jsx             # App entry point
            `
        },
        {
            title: '📚 Libraries Used',
            titleAr: '📚 المكتبات المستخدمة',
            items: [
                { name: 'React 19', desc: 'UI Library', descAr: 'مكتبة واجهة المستخدم' },
                { name: 'React Router DOM 7', desc: 'Client-side Routing', descAr: 'التنقل بين الصفحات' },
                { name: 'Axios', desc: 'HTTP Client for API calls', descAr: 'طلبات الـ API' },
                { name: 'i18next + react-i18next', desc: 'Internationalization (AR/EN)', descAr: 'دعم اللغة العربية والإنجليزية' },
                { name: 'React Icons', desc: 'Icon library', descAr: 'مكتبة الأيقونات' },
                { name: 'Vite', desc: 'Build tool & dev server', descAr: 'أداة البناء والتطوير' }
            ]
        },
        {
            title: '📄 User Pages',
            titleAr: '📄 صفحات المستخدم',
            items: [
                { name: 'Home', path: '/', desc: 'Products listing', descAr: 'عرض المنتجات' },
                { name: 'ProductDetails', path: '/product/:id', desc: 'Product info, reviews', descAr: 'تفاصيل المنتج والتقييمات' },
                { name: 'Cart', path: '/cart', desc: 'Shopping cart', descAr: 'سلة التسوق' },
                { name: 'Checkout', path: '/checkout', desc: 'Place order', descAr: 'إتمام الطلب' },
                { name: 'Orders', path: '/orders', desc: 'Order history', descAr: 'سجل الطلبات' },
                { name: 'OrderDetails', path: '/order/:id', desc: 'Order details', descAr: 'تفاصيل الطلب' },
                { name: 'Profile', path: '/profile', desc: 'User settings', descAr: 'إعدادات الحساب' },
                { name: 'Login', path: '/login', desc: 'User login', descAr: 'تسجيل الدخول' },
                { name: 'Signup', path: '/signup', desc: 'Create account', descAr: 'إنشاء حساب' },
                { name: 'ForgotPassword', path: '/forgot-password', desc: 'Request OTP', descAr: 'نسيت كلمة المرور' },
                { name: 'ResetPassword', path: '/reset-password', desc: 'Reset with OTP', descAr: 'إعادة تعيين كلمة المرور' }
            ]
        },
        {
            title: '🔐 Admin Pages',
            titleAr: '🔐 صفحات الأدمن',
            items: [
                { name: 'AdminDashboard', path: '/admin', desc: 'Admin home', descAr: 'لوحة التحكم' },
                { name: 'ProductList', path: '/admin/products', desc: 'Manage products', descAr: 'إدارة المنتجات' },
                { name: 'ProductForm', path: '/admin/products/add', desc: 'Add product', descAr: 'إضافة منتج' },
                { name: 'ProductEdit', path: '/admin/products/edit/:id', desc: 'Edit product', descAr: 'تعديل منتج' },
                { name: 'CategoryManager', path: '/admin/categories', desc: 'Manage categories', descAr: 'إدارة الفئات' },
                { name: 'CouponManager', path: '/admin/coupons', desc: 'Manage coupons', descAr: 'إدارة الكوبونات' },
                { name: 'GlobalDiscount', path: '/admin/discount', desc: 'Apply discounts', descAr: 'تطبيق الخصومات' }
            ]
        },
        {
            title: '🔌 API Endpoints',
            titleAr: '🔌 نقاط الـ API',
            items: [
                { name: 'Auth', desc: 'login, signup, profile, forget-password, reset-password, google', descAr: 'تسجيل الدخول والتسجيل' },
                { name: 'Products', desc: 'CRUD, search, discount', descAr: 'إدارة المنتجات' },
                { name: 'Categories', desc: 'CRUD operations', descAr: 'إدارة الفئات' },
                { name: 'Coupons', desc: 'CRUD operations', descAr: 'إدارة الكوبونات' },
                { name: 'Reviews', desc: 'Add, get, delete', descAr: 'التقييمات' },
                { name: 'Cart', desc: 'Add, get, remove', descAr: 'سلة التسوق' },
                { name: 'Orders', desc: 'Create, update, get, delete', descAr: 'الطلبات' }
            ]
        },
        {
            title: '🎨 Design System',
            titleAr: '🎨 نظام التصميم',
            content: `
CSS Variables (Theme):
--primary-color: #8B5CF6 (Purple)
--secondary-color: #EC4899 (Pink)
--background-color: #0F172A (Dark)
--surface-color: #1E293B
--text-color: #F1F5F9
--text-secondary: #94A3B8
--border-color: #334155
--success-color: #10B981
--error-color: #EF4444
--warning-color: #F59E0B

Features:
• Dark theme by default
• RTL support (Arabic)
• Responsive grid layouts
• Gradient text headers
• Card-based components
• Status indicators (colors/icons)
            `
        }
    ];

    return (
        <div className="container" style={{ padding: '2rem 0', maxWidth: '1000px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{
                    fontSize: '2.5rem',
                    background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.5rem'
                }}>
                    Atena E-Commerce
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                    {isRTL ? 'توثيق المشروع الكامل' : 'Complete Project Documentation'}
                </p>
            </div>

            {sections.map((section, idx) => (
                <Card key={idx} style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{
                        color: 'var(--primary-color)',
                        marginBottom: '1rem',
                        fontSize: '1.3rem'
                    }}>
                        {isRTL ? section.titleAr : section.title}
                    </h2>

                    {section.content && (
                        <pre style={{
                            background: 'var(--background-color)',
                            padding: '1rem',
                            borderRadius: 'var(--radius-md)',
                            overflow: 'auto',
                            fontSize: '0.85rem',
                            lineHeight: 1.6,
                            direction: 'ltr',
                            textAlign: 'left'
                        }}>
                            {section.content}
                        </pre>
                    )}

                    {section.items && (
                        <div style={{ overflow: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                                        <th style={{ padding: '0.75rem', textAlign: isRTL ? 'right' : 'left' }}>
                                            {isRTL ? 'الاسم' : 'Name'}
                                        </th>
                                        {section.items[0]?.path && (
                                            <th style={{ padding: '0.75rem', textAlign: isRTL ? 'right' : 'left' }}>
                                                {isRTL ? 'المسار' : 'Path'}
                                            </th>
                                        )}
                                        <th style={{ padding: '0.75rem', textAlign: isRTL ? 'right' : 'left' }}>
                                            {isRTL ? 'الوصف' : 'Description'}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {section.items.map((item, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '0.75rem', fontWeight: 500, fontFamily: 'monospace' }}>
                                                {item.name}
                                            </td>
                                            {item.path && (
                                                <td style={{ padding: '0.75rem', color: 'var(--secondary-color)', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                                                    {item.path}
                                                </td>
                                            )}
                                            <td style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>
                                                {isRTL ? item.descAr : item.desc}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </Card>
            ))}

            <Card style={{ textAlign: 'center', padding: '2rem' }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {isRTL ? 'تم التطوير بواسطة' : 'Developed with'} ❤️
                </p>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    React + Vite + Axios + i18next
                </div>
            </Card>
        </div>
    );
};

export default Documentation;
