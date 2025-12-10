import React from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import './AdminDashboard.css';

function AdminDashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (data.error) alert(data.error);
      else navigate("/login");
    } catch {
      alert("Logout failed");
    }
  };

  const cards = [
    {
      title: "Manage Users",
      description: "Modify users, update roles, view user info",
      path: "/manage-users",
      color: "#4f46e5",
    },
    {
      title: "Manage Products",
      description: "Add/Delete products, update stock & prices",
      path: "/manage-products",
      color: "#16a34a",
    },
    {
      title: "Business Analytics",
      description: "View daily, monthly, yearly business analytics",
      path: "/analytics",
      color: "#eab308",
    },
  ];

  return (
    <div className="dashboard-container">
      <AdminHeader userName="Admin" onLogout={handleLogout} />

      <h2 className="dashboard-title">Admin Dashboard</h2>

      <div className="cards-grid">
        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => navigate(card.path)}
            className="dashboard-card"
            style={{ borderTop: `5px solid ${card.color}` }}
          >
            <h3 className="card-title">{card.title}</h3>
            <p className="card-desc">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;
