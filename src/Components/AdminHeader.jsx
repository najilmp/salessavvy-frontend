import React from "react";
import './AdminHeader.css';

function AdminHeader({ userName = "Admin", onLogout }) {
  return (
    <header className="admin-header">
      <div className="admin-title">
        <h1>SalesSavvy</h1>
        <p>Admin Dashboard</p>
      </div>
      <div className="admin-actions">
        <span className="admin-username">{userName}</span>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;
