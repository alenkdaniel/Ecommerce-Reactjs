import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/cartContext";
import { AuthContext } from "../../context/AuthContext";
import { OrdersContext } from "../../context/ordersContext";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import { toast } from "react-toastify";
import "./Checkout.css";

const Checkout = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const { isAuthenticated, shippingDetails, saveShippingDetails,currentUser } =useContext(AuthContext);
  const { addOrder } = useContext(OrdersContext);

  const navigate = useNavigate();

const [form, setForm] = useState(() => ({
  name: "",
  address: "",
  phone: "",
  payment: "Cash on Delivery",
}));


  const [error, setError] = useState("");

useEffect(() => {
  if (shippingDetails) {
    setForm(shippingDetails);
  }
}, [shippingDetails]);



  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!form.name || !form.address || !form.phone) {
      setError("Please fill all details");
      return false;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Enter valid 10 digit phone number");
      return false;
    }

    setError("");
    return true;
  };

const handleOrderAll = () => {
  if (!validateForm()) return;

  if (!currentUser) {
    alert("Session expired. Please login again.");
    navigate("/login");
    return;
  }

  saveShippingDetails(form);

  addOrder(cartItems, totalAmount, form, currentUser.id);

  cartItems.forEach((item) => removeFromCart(item.id));

  toast.success("Order placed successfully");
  navigate("/orders");
};

  const handleOrderSingleItem = (id) => {
  if (!validateForm()) return;

  if (!currentUser) {
    toast.error("Session expired. Please login again.");
    navigate("/login");
    return;
  }

  saveShippingDetails(form);

  const item = cartItems.find((i) => i.id === id);
  if (!item) return;

  addOrder([item], item.price * item.qty, form, currentUser.id);

  removeFromCart(id);

  toast.success("Product ordered successfully!");
  navigate("/orders");
};


  const clearDetails = () => {
    const empty = {
      name: "",
      address: "",
      phone: "",
      payment: "Cash on Delivery",
    };

    saveShippingDetails(empty);
    setForm(empty);
  };
  if (!form || !Array.isArray(cartItems)) {
  return null;
}


  return (
    <div className="checkout-page">
      <h2 className="checkout-title">Secure Checkout</h2>

      {cartItems.length === 0 ? (
        <p className="empty-text">Your cart is empty</p>
      ) : (
        <div className="checkout-layout">
          <div className="checkout-form">
            <h3>Shipping Details</h3>

            {error && <p className="error-msg">{error}</p>}

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />

            <textarea
              name="address"
              placeholder="Delivery Address"
              value={form.address}
              onChange={handleChange}
            ></textarea>

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />

            <select
              name="payment"
              value={form.payment}
              onChange={handleChange}
            >
              <option>Cash on Delivery</option>
              <option>UPI Payment</option>
              <option>Card Payment</option>
            </select>

            <Button variant="danger" onClick={clearDetails}>
              Clear Saved Details
            </Button>
          </div>

          <div className="checkout-summary">
            <h3>Order Summary</h3>

            <div className="checkout-items">
              {cartItems.map((item) => (
                item ? (
                  <div key={item.id} className="checkout-item">
                  <div>
                    <h5>{item.name}</h5>
                    <p>
                      ₹{item.price} × {item.qty}
                    </p>
                  </div>

                  <strong>₹{item.price * item.qty}</strong>

                  <Button
                    variant="success"
                    onClick={() => handleOrderSingleItem(item.id)}
                  >
                    Buy Now
                  </Button>
                </div>
                ):null
              ))}
            </div>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="summary-row total">
              <span>Total Amount</span>
              <span>₹{totalAmount}</span>
            </div>

            <Button className="place-order-btn" onClick={handleOrderAll}>
              Order All Items
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
