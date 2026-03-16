import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const { currentUser, authLoading } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const userId = currentUser?.id;



  useEffect(() => {
    
    if (authLoading) return;
    if (!userId) return;

    const key = `cart_${userId}`;
    const storedCart = JSON.parse(localStorage.getItem(key)) || [];
    setCartItems(storedCart);
  }, [userId, authLoading]);

  
  useEffect(() => {
    if (authLoading) return;
    if (!userId) return;

    const key = `cart_${userId}`;
    localStorage.setItem(key, JSON.stringify(cartItems));
  }, [cartItems, userId, authLoading]);
 
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const incQty = (id) =>
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      )
    );

  const decQty = (id) =>
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === id && i.qty > 1
          ? { ...i, qty: i.qty - 1 }
          : i
      )
    );

  const removeFromCart = (id) =>
    setCartItems((prev) => prev.filter((i) => i.id !== id));

  const clearCart = () => {
    setCartItems([]);
    if (userId) localStorage.removeItem(`cart_${userId}`);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        incQty,
        decQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
