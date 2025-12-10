import React, { useState } from "react";
import AdminHeader from "./AdminHeader";
import "./ManageProducts.css"; // Import custom CSS

function ManageProducts() {
  const [activeForm, setActiveForm] = useState(null);
  const [addData, setAddData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
    imageUrl: "",
  });
  const [deleteId, setDeleteId] = useState("");
  const [message, setMessage] = useState("");

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/admin/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...addData,
          price: parseFloat(addData.price),
          stock: parseInt(addData.stock),
          categoryId: parseInt(addData.categoryId),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Failed to add product");
        return;
      }

      setMessage("Product added successfully!");
      setAddData({ name: "", description: "", price: "", stock: "", categoryId: "", imageUrl: "" });
    } catch (err) {
      setMessage("Something went wrong!");
    }
  };

  const handleDeleteProduct = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/admin/products/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ productId: parseInt(deleteId) }),
      });

      const data = await res.text();

      if (!res.ok) {
        setMessage(data.message || "Failed to delete product");
        return;
      }

      setMessage("Product deleted successfully!");
      setDeleteId("");
    } catch (err) {
      setMessage("Something went wrong!");
    }
  };

  const handleLogout = async () => {
  try {
      const res = await fetch("http://localhost:8080/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (!data.error) window.location.href = "/login";
    } catch {
      alert("Logout failed");
    }
  };


  return (
    <div className="manage-products-page">
      <AdminHeader userName="Admin" onLogout={handleLogout} />
      <div className="manage-products-container">
        <h1 className="title">Manage Products</h1>

        {/* Cards */}
        <div className="cards-container">
          <div className="card add-card" onClick={() => setActiveForm("add")}>
            <h2>Add Product</h2>
            <p>Add a new product</p>
          </div>
          <div className="card delete-card" onClick={() => setActiveForm("delete")}>
            <h2>Delete Product</h2>
            <p>Delete a product by ID</p>
          </div>
        </div>

        {/* Message */}
        {message && <p className="message">{message}</p>}

        {/* Add Product Form */}
        {activeForm === "add" && (
          <form onSubmit={handleAddProduct} className="form-container">
            <h2>Add Product</h2>
            <label>Name</label>
            <input type="text" value={addData.name} onChange={(e) => setAddData({ ...addData, name: e.target.value })} required />

            <label>Description</label>
            <input type="text" value={addData.description} onChange={(e) => setAddData({ ...addData, description: e.target.value })} />

            <label>Price</label>
            <input type="number" value={addData.price} onChange={(e) => setAddData({ ...addData, price: e.target.value })} required />

            <label>Stock</label>
            <input type="number" value={addData.stock} onChange={(e) => setAddData({ ...addData, stock: e.target.value })} required />

            <label>Category ID</label>
            <input type="number" value={addData.categoryId} onChange={(e) => setAddData({ ...addData, categoryId: e.target.value })} required />

            <label>Image URL</label>
            <input type="text" value={addData.imageUrl} onChange={(e) => setAddData({ ...addData, imageUrl: e.target.value })} />

            <button type="submit">Add Product</button>
          </form>
        )}

        {/* Delete Product Form */}
        {activeForm === "delete" && (
          <form onSubmit={handleDeleteProduct} className="form-container">
            <h2>Delete Product</h2>
            <label>Product ID</label>
            <input type="number" value={deleteId} onChange={(e) => setDeleteId(e.target.value)} required />
            <button type="submit" className="delete-btn">Delete Product</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ManageProducts;
