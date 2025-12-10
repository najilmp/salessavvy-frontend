import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AuthForm.css';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userData = { username, password };

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
        credentials: "include"
      });

      const data = await response.json();
      if (response.ok) {
        data.role === "ADMIN" ? navigate("/dashboard") : navigate("/products");
      } else {
        alert(data.error || "Login failed");
      }
    } catch (error) {
      alert(error);
    }

    setUsername("");
    setPassword("");
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>SalesSavvy</h1>
        <p>Login to access your account</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Username</label>
        <input type="text" placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} required />

        <label>Password</label>
        <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button>Login</button>
        <Link to="/">New user? Sign up here</Link>
      </form>
    </div>
  );
}

export default Login;
