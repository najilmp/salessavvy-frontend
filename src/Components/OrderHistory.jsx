import React, { useEffect, useState } from "react";
import Header from "./Header";
import './OrderHistory.css';

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const loadOrders = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/orders", { credentials: "include" });
      const data = await res.json();

      if (data.error) {
        alert(data.error);
      } else {
        setOrders(data.products);
        setUser({ name: data.username, role: data.role });
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/logout", { method: "POST", credentials: "include" });
      const data = await res.json();
      if (data.error) alert(data.error);
      else window.location.href = "/login";
    } catch {
      alert("Logout failed");
    }
  };

  useEffect(() => { loadOrders(); }, []);

  if (loading) return <h2>Loading orders...</h2>;

  return (
    <div>
      <Header user={user} cartCount={0} onLogout={handleLogout} />

      <div className="orders-container">
        <h2>My Orders</h2>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <div className="orders-grid">
            {orders.map((o) => (
              <div key={o.product_id + "-" + o.order_id} className="order-card">
                <img src={o.image_url || "/placeholder.jpg"} alt={o.name} />
                <div className="order-details">
                  <h3>{o.name}</h3>
                  <p>{o.description}</p>
                  <p><strong>Order ID:</strong> {o.order_id}</p>
                  <p><strong>Price per unit:</strong> ₹{o.price_per_unit}</p>
                  <p><strong>Quantity:</strong> {o.quantity}</p>
                  <p><strong>Purchased Date:</strong> {formatDate(o.purchased_date)}</p>
                  <p><strong>Total Price:</strong> ₹{o.total_price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
