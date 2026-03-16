import React, { useContext } from "react";
import { OrdersContext } from "../../../context/ordersContext";
import "./ManageOrders.css";

const ManageOrders = () => {
  const { orders, updateOrderStatus } = useContext(OrdersContext);

  return (
    <div className="admin-orders-page">
      <h2>Manage Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="admin-order-card">
     
            <div className="order-top">
              <div>
                <p className="order-id">Order #{order.id}</p>
                <p className="order-user">User ID: {order.userId}</p>
                <p className="order-date">
                  {order.date} | {order.time}
                </p>
              </div>

              <select
                value={order.status}
                onChange={(e) =>
                  updateOrderStatus(order.id, e.target.value)
                }
                className={`status-select ${order.status.toLowerCase()}`}
              >
                <option value="Placed">Placed</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>

           
            <div className="order-items">
              {order.items.map((item) => (
                <div key={item.id} className="order-item">
                  <span>{item.name}</span>
                  <span>
                    ₹{item.price} × {item.qty}
                  </span>
                </div>
              ))}
            </div>

       
            <div className="order-total">
              Total: ₹{order.total}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ManageOrders;
