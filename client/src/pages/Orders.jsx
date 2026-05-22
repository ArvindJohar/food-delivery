import { useEffect, useState } from "react";
import api from "../services/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    api.get("/orders", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(res => {
      setOrders(res.data);
    });
  }, []);

 return (
  <div className="orders-container">

    <h1 className="orders-title">My Orders 📦</h1>

    {orders.length === 0 ? (
      <p className="empty-orders">No orders yet</p>
    ) : (
      orders.map(order => (
        <div key={order._id} className="order-card">

          <div className="order-header">
            <span>Order ID: {order._id.slice(-6)}</span>
            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="order-items">
            {order.items.map((item, idx) => (
              <p key={idx}>
                • {item.food?.name || "Food"} x {item.quantity}
              </p>
            ))}
          </div>

          <div className="order-total">
            Total: ₹{order.totalAmount}
          </div>

        </div>
      ))
    )}

  </div>
);
}