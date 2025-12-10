import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import './Cart.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState({});
  const [user, setUser] = useState({ name: "User" });
  const navigate = useNavigate();

  const fetchCartItems = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/cart/items", { credentials: "include" });
      const data = await res.json();
      setCartItems(data.items || data);
      if (data.user) setUser({ name: data.user.name });
    } catch {
      console.error("Failed to fetch cart items");
    }
  };

  const updateQuantity = async (cartId, newQty) => {
    if (newQty <= 0) return;
    try {
      const res = await fetch("http://localhost:8080/api/cart/update", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartId, quantity: newQty }),
      });
      const data = await res.json();
      if (!res.ok) setError((prev) => ({ ...prev, [cartId]: data.error || "Failed to update quantity" }));
      else { fetchCartItems(); setError((prev) => ({ ...prev, [cartId]: "" })); }
    } catch (err) { setError((prev) => ({ ...prev, [cartId]: err.message || "Failed to update quantity" })); }
  };

  const deleteCartItem = async (cartId) => {
    try {
      const res = await fetch(`http://localhost:8080/api/cart/delete`, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartId }),
      });
      const data = await res.json();
      if (!res.ok) setError((prev) => ({ ...prev, [cartId]: data.error || "Failed to delete item" }));
      else { fetchCartItems(); setError((prev) => ({ ...prev, [cartId]: "" })); }
    } catch (err) { setError((prev) => ({ ...prev, [cartId]: err.message || "Failed to delete item" })); }
  };

  // Totals
  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const shipping = cartItems.length > 0 ? 370 : 0;
  const grandTotal = subtotal + shipping;

  const handleCheckout = async () => {
    try {
      const requestBody = {
        totalAmount: subtotal,
        cartItems: cartItems.map((item) => ({ productId: item.productId, quantity: item.quantity, price: item.price })),
      };
      const response = await fetch("http://localhost:8080/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(requestBody),
      });
      if (!response.ok) { const err = await response.json(); throw new Error(err.error || "Payment order creation failed"); }
      const data = await response.json();

      const options = {
        key: "rzp_test_Rnt7CjrNBTJ7Ur",
        amount: Math.round(subtotal * 100),
        currency: "INR",
        name: "SalesSavvy",
        description: "Checkout Payment",
        order_id: data.orderId,
        handler: async function (response) {
          try {
            const verifyResponse = await fetch("http://localhost:8080/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "include",
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });
            if (verifyResponse.ok) { alert("Payment successful!"); navigate("/products"); }
            else { alert("Payment verification failed"); }
          } catch (err) { console.error(err); }
        },
        prefill: { name: "User Name", email: "test@example.com", contact: "9999999999" },
        theme: { color: "#3399cc" },
      };
      new window.Razorpay(options).open();
    } catch (err) { alert("Payment failed. Try again."); console.error(err); }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/logout", { method: "POST", credentials: "include" });
      const data = await res.json();
      if (data.error) alert(data.error);
      else navigate("/login");
    } catch { alert("Logout failed"); }
  };

  useEffect(() => { fetchCartItems(); }, []);

  return (
    <div>
      <Header user={user} cartCount={cartItems.length} onLogout={handleLogout} />

      <div className="cart-container">
        <h2>Your Cart</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.cartId} className="cart-card">
                  <img src={item.images?.[0]?.image_url || "/placeholder.jpg"} alt={item.name} />
                  <div className="cart-details">
                    <h4>{item.name}</h4>
                    <p>Price: ₹{item.price}</p>

                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}>+</button>
                    </div>

                    <button className="remove-btn" onClick={() => deleteCartItem(item.cartId)}>Remove</button>

                    <p>Subtotal: ₹{item.price * item.quantity}</p>
                    {error[item.cartId] && <p className="error">{error[item.cartId]}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>
              <p>Subtotal: ₹{subtotal}</p>
              <p>Shipping: ₹{shipping}</p>
              <h2>Total: ₹{grandTotal}</h2>
              <button className="checkout-btn" onClick={handleCheckout} disabled={cartItems.length === 0}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
