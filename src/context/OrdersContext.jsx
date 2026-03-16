import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

export const OrdersContext = createContext();

const OrdersProvider = ({ children }) => {
  const { currentUser, authLoading } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const userId = currentUser?.id;
  const isAdmin = currentUser?.role === "admin";


  useEffect(() => {
    if (authLoading) return;

    if (isAdmin) {
      const all = JSON.parse(localStorage.getItem("all_orders")) || [];
      setOrders(all);
      return;
    }

    if (userId) {
      const key = `orders_${userId}`;
      const userOrders = JSON.parse(localStorage.getItem(key)) || [];
      setOrders(userOrders);
    }
  }, [userId, isAdmin, authLoading]);

  const addOrder = (items, total, shipping) => {
    if (!userId) return;

    const newOrder = {
      id: Date.now(),
      userId,
      items,
      total,
      shipping,
      status: "Placed",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };

    const userKey = `orders_${userId}`;
    const userOrders = JSON.parse(localStorage.getItem(userKey)) || [];
    localStorage.setItem(userKey, JSON.stringify([newOrder, ...userOrders]));

    const allOrders = JSON.parse(localStorage.getItem("all_orders")) || [];
    localStorage.setItem("all_orders",JSON.stringify([newOrder, ...allOrders]));

    setOrders((prev) => [newOrder, ...prev]);
  };

  
  const cancelOrder = (orderId) => {
    if (!userId) return;

    const allOrders = JSON.parse(localStorage.getItem("all_orders")) || [];

    const updatedAll = allOrders.map((order) =>
      order.id === orderId && order.status === "Placed"
        ? { ...order, status: "Cancelled" }
        : order
    );

    localStorage.setItem("all_orders", JSON.stringify(updatedAll));


    const userKey = `orders_${userId}`;
    const userOrders = JSON.parse(localStorage.getItem(userKey)) || [];

    const updatedUser = userOrders.map((order) =>
      order.id === orderId && order.status === "Placed"
        ? { ...order, status: "Cancelled" }
        : order
    );

    localStorage.setItem(userKey, JSON.stringify(updatedUser));
    setOrders(updatedUser);
  };

  
  const updateOrderStatus = (orderId, newStatus) => {
    const allOrders = JSON.parse(localStorage.getItem("all_orders")) || [];

    const updated = allOrders.map((order) =>
      order.id === orderId
        ? { ...order, status: newStatus }
        : order
    );

    localStorage.setItem("all_orders", JSON.stringify(updated));
    setOrders(updated);

  
    updated.forEach((order) => {
      const key = `orders_${order.userId}`;
      const userOrders = JSON.parse(localStorage.getItem(key)) || [];

      const synced = userOrders.map((o) =>
        o.id === order.id
          ? { ...o, status: order.status }
          : o
      );

      localStorage.setItem(key, JSON.stringify(synced));
    });
  };

  return (
    <OrdersContext.Provider
      value={{
        orders,
        addOrder,
        cancelOrder,        
        updateOrderStatus,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
};

export default OrdersProvider;
