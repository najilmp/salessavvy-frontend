import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AuthForm.css';

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userData = { username, email, password, role };

    try {
      const response = await fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
      });

      const data = await response.json();
      alert(response.ok ? data.message : data.error);
    } catch (error) {
      alert("Server error!");
    }

    setUsername("");
    setEmail("");
    setPassword("");
    setRole("");
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>SalesSavvy</h1>
        <p>Sign up to start managing your sales efficiently</p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Username</label>
        <input type="text" placeholder="Enter your username" value={username} onChange={(e) => setUsername(e.target.value)} required />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Password</label>
        <input type="password" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)} required>
          <option value="">-- Select Role --</option>
          <option value="CUSTOMER">CUSTOMER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button type="submit">Sign Up</button>
        <Link to="/login">Already a user? Login here</Link>
      </form>
    </div>
  );
}

export default Register;
