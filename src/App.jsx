import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { useTranslation } from 'react-i18next';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Profile from './pages/Profile';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import Documentation from './pages/Documentation';
import AuthCallback from './pages/AuthCallback';
import Navbar from './components/common/Navbar';

import AdminDashboard from './pages/admin/AdminDashboard';
import ProductForm from './pages/admin/ProductForm';
import ProductList from './pages/admin/ProductList';
import ProductEdit from './pages/admin/ProductEdit';
import GlobalDiscount from './pages/admin/GlobalDiscount';
import CategoryManager from './pages/admin/CategoryManager';
import CouponManager from './pages/admin/CouponManager';
import CategoryProducts from './pages/CategoryProducts';
import Settings from './pages/Settings';

// Placeholder Pages for now
const NotFound = () => {
  const { t } = useTranslation();
  return <div className="container" style={{ padding: '2rem', textAlign: 'center' }}><h1>404 - {t('pageNotFound')}</h1></div>;
};

const Layout = ({ children }) => {
  const { t } = useTranslation();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flexGrow: 1 }}>
        {children}
      </main>
      <footer style={{ background: 'var(--surface-color)', padding: '2rem 0', marginTop: 'auto', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          &copy; {new Date().getFullYear()} Atena. {t('allRightsReserved')}.
        </div>
      </footer>
    </div>
  );
};

// Required for Link usage inside Layout, but Router is in main.jsx. 
// However, Link uses context. Since Layout is inside App which is inside Router in main.jsx, it's fine.
// BUT, Layout uses Link which must be inside Router. App is indeed inside Router in main.jsx.

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/order/:id" element={<OrderDetails />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/category/:id" element={<CategoryProducts />} />
            <Route path="/settings" element={<Settings />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/products" element={<ProductList />} />
            <Route path="/admin/products/add" element={<ProductForm />} />
            <Route path="/admin/products/edit/:id" element={<ProductEdit />} />
            <Route path="/admin/discount" element={<GlobalDiscount />} />
            <Route path="/admin/categories" element={<CategoryManager />} />
            <Route path="/admin/coupons" element={<CouponManager />} />

            {/* Documentation */}
            <Route path="/docs" element={<Documentation />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

