import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import './Products.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await fetch(`http://localhost:8080/api/products?category=${category}`, { credentials: "include" });
      const data = await res.json();
      if (data.error) setError(data.error);
      else { setUser(data.user); setProducts(data.products); }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const fetchCartCount = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/cart/count", { credentials: "include" });
      const data = await res.json();
      setCartCount(data.count);
    } catch {}
  };

  const handleAddToCart = async (product) => {
    try {
      const res = await fetch("http://localhost:8080/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ productId: product.product_id, quantity: 1 }),
      });
      const data = await res.json();
      alert(data.message || "Added to cart!");
      fetchCartCount();
    } catch {
      alert("Failed to add to cart");
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/logout", { method: "POST", credentials: "include" });
      const data = await res.json();
      if (data.error) alert(data.error);
      else { alert("Logged out successfully!"); navigate("/login"); }
    } catch { alert("Logout failed"); }
  };

  useEffect(() => { fetchProducts(); }, [category]);
  useEffect(() => { fetchCartCount(); }, []);

  if (loading) return <h2>Loading products...</h2>;
  if (error) return <h3 style={{ color: "red" }}>{error}</h3>;

  return (
    <div>
      <Header user={user} cartCount={cartCount} onLogout={handleLogout} />

      <div className="product-controls">
        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">Filter</option>
          <option value="Shirts">Shirts</option>
          <option value="Pants">Pants</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Mobile Accessories">Mobile Accessories</option>
          <option value="Accessories">Accessories</option>
        </select>
        <button className="orders-btn" onClick={() => navigate("/orders")}>My Orders</button>
      </div>

      <div className="product-grid">
        {products.map(p => (
          <div key={p.product_id} className="product-card">
            <img src={p.images?.[0] || "/placeholder.jpg"} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p><strong>₹{p.price}</strong></p>
            <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
