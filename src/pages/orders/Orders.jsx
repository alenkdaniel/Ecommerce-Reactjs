import React, { useContext } from "react";
import { OrdersContext } from "../../context/ordersContext";
import { AuthContext } from "../../context/AuthContext";
import "./Orders.css";

const Orders = () => {
  const { orders, cancelOrder } = useContext(OrdersContext);
  const { currentUser, authLoading } = useContext(AuthContext);


  if (authLoading) {
    return <div className="orders-loading">Loading orders...</div>;
  }


  if (!currentUser) {
    return (
      <div className="orders-loading">
        Please login to view your orders
      </div>
    );
  }


  const userOrders = orders.filter(
    (order) => order.userId === currentUser.id
  );

  return (
    <div className="orders-page">
      <h2 className="orders-title">My Orders</h2>

      {userOrders.length === 0 ? (
        <p className="no-orders">
          You have not placed any orders yet.
        </p>
      ) : (
        <div className="orders-list">
          {userOrders.map((order) => (
            <div key={order.id} className="order-card">

       
              <div className="order-header">
                <div>
                  <h4>Order #{order.id}</h4>
                  <p className="order-date">
                    {order.date} • {order.time}
                  </p>
                </div>

                <span
                  className={`order-status ${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>
              </div>

              
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p className="item-name">{item.name}</p>
                      <p className="item-qty">
                        ₹{item.price} × {item.qty}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            
              <div className="order-footer">
                <div>
                  <p>
                    <strong>Total:</strong> ₹{order.total}
                  </p>
                  <p className="payment">
                    Payment: {order.shipping.payment}
                  </p>
                </div>

                
                {order.status === "Placed" && (
                  <button
                    className="cancel-btn"
                    onClick={() => cancelOrder(order.id)}
                  >
                    Cancel Order
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
