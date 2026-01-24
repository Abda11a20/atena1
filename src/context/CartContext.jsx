import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [cartTotal, setCartTotal] = useState(0);

    useEffect(() => {
        if (user) {
            fetchCart();
        } else {
            setCartItems([]);
            setCartTotal(0);
        }
    }, [user]);

    const calculateTotal = (items) => {
        return items.reduce((sum, item) => {
            const product = item.productId;
            if (!product) return sum;
            const price = parseFloat(product.price) || 0;
            return sum + (price * (item.quantity || 1));
        }, 0);
    };

    const fetchCart = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/cart/');
            // Backend returns: { data: { products: [{ productId: {...}, quantity }] } }
            const cartData = data.data || data;
            const products = cartData.products || [];
            setCartItems(products);
            setCartTotal(calculateTotal(products));
        } catch (error) {
            // 404 means no cart exists for this user yet, which is fine.
            if (error.response && error.response.status === 404) {
                setCartItems([]);
                setCartTotal(0);
                return;
            }
            console.error("Failed to fetch cart", error);
            setCartItems([]);
            setCartTotal(0);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (productId, quantity = 1) => {
        try {
            // PUT /cart/
            await api.put('/cart/', { productId, quantity });
            await fetchCart();
            return true;
        } catch (error) {
            console.error("Failed to add to cart", error);
            throw error;
        }
    };

    const removeFromCart = async (productId) => {
        try {
            // DELETE /cart/:productId
            await api.delete(`/cart/${productId}`);
            await fetchCart();
            return true;
        } catch (error) {
            console.error("Failed to remove from cart", error);
            throw error;
        }
    };

    const updateCartItem = async (productId, quantity) => {
        // PUT /cart/ handles both add and update
        if (quantity <= 0) {
            return removeFromCart(productId);
        }
        await addToCart(productId, quantity);
    };

    const clearCart = () => {
        setCartItems([]);
        setCartTotal(0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + (item.quantity || 1), 0);
    };

    const value = {
        cartItems,
        cartTotal,
        loading,
        addToCart,
        removeFromCart,
        updateCartItem,
        fetchCart,
        clearCart,
        getCartCount
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
