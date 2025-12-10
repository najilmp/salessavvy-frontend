import React, { useState } from "react";
import AdminHeader from "./AdminHeader";
import './ManageUsers.css';

const ManageUsers = () => {
  const [activeForm, setActiveForm] = useState(null);
  const [userId, setUserId] = useState("");
  const [userData, setUserData] = useState(null);
  const [modifyData, setModifyData] = useState({
    userId: "",
    username: "",
    email: "",
    role: "",
  });
  const [message, setMessage] = useState("");

  // Fetch user by ID
  const handleGetUser = async (e) => {
    e.preventDefault();
    setMessage("");
    setUserData(null);

    try {
      const res = await fetch(
        `http://localhost:8080/admin/user/getbyid?userId=${userId}`,
        { method: "GET", credentials: "include" }
      );

      if (!res.ok) {
        const data = await res.text();
        setMessage(data);
        return;
      }

      const data = await res.json();
      setUserData(data);
      setModifyData({
        userId: data.user_id,
        username: data.username,
        email: data.email,
        role: data.role,
      });
    } catch (err) {
      setMessage("Failed to fetch user.");
    }
  };

  // Modify user
  const handleModifySubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/admin/user/modify", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(modifyData),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Failed to update user");
        return;
      }

      setMessage("User updated successfully!");
    } catch {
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
    <div className="manage-users-container">
      <AdminHeader userName="Admin" onLogout={handleLogout} />

      <div className="manage-users-content">
        <h2 className="page-title">Manage Users</h2>

        {/* Cards */}
        <div className="cards-grid">
          <div
            className="action-card modify-card"
            onClick={() => setActiveForm("modify")}
          >
            <h3>Modify User</h3>
            <p>Update username, email, role</p>
          </div>

          <div
            className="action-card get-card"
            onClick={() => setActiveForm("get")}
          >
            <h3>Get User Details</h3>
            <p>Fetch complete user info</p>
          </div>
        </div>

        {/* Message */}
        {message && <p className="form-message">{message}</p>}

        {/* GET USER FORM */}
        {activeForm === "get" && (
          <form onSubmit={handleGetUser} className="user-form">
            <h3>Get User Details</h3>
            <input
              type="number"
              placeholder="User ID"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
            <button type="submit">Fetch User</button>

            {userData && (
              <div className="user-details">
                <p><b>ID:</b> {userData.user_id}</p>
                <p><b>Name:</b> {userData.username}</p>
                <p><b>Email:</b> {userData.email}</p>
                <p><b>Role:</b> {userData.role}</p>
              </div>
            )}
          </form>
        )}

        {/* MODIFY USER FORM */}
        {activeForm === "modify" && (
          <form onSubmit={handleModifySubmit} className="user-form">
            <h3>Modify User</h3>
            <input
              type="number"
              placeholder="User ID"
              value={modifyData.userId}
              onChange={(e) =>
                setModifyData({ ...modifyData, userId: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Username"
              value={modifyData.username}
              onChange={(e) =>
                setModifyData({ ...modifyData, username: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={modifyData.email}
              onChange={(e) =>
                setModifyData({ ...modifyData, email: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Role (USER / ADMIN)"
              value={modifyData.role}
              onChange={(e) =>
                setModifyData({ ...modifyData, role: e.target.value })
              }
            />
            <button type="submit">Update User</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ManageUsers;
