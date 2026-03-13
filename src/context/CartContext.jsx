/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [purchased, setPurchased] = useState([]);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const addToCart = (item) => {
    setCartItems((prev) => {
      if (prev.find((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const checkout = () => {
    setPurchased((prev) => [...prev, ...cartItems]);
    setCartItems([]);
    setCheckoutDone(true);
    setTimeout(() => setCheckoutDone(false), 4000);
  };

  const isInCart = (itemId) => cartItems.some((i) => i.id === itemId);
  const isPurchased = (itemId) => purchased.some((i) => i.id === itemId);

  const total = cartItems.reduce((sum, i) => sum + i.price, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, checkout, isInCart, isPurchased, total, checkoutDone, purchased }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
