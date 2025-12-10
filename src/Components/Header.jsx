import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import './Header.css';

function Header({ user, cartCount, onLogout }) {
  const navigate = useNavigate();

  return (
    <header className="header-container">
      <h1 className="header-title" onClick={() => navigate("/")}>SalesSavvy</h1>

      <div className="header-right">
        {user && <span className="header-user">Hello, {user.name}</span>}

        <button className="header-button" onClick={() => navigate("/cart")}>
          <FaShoppingCart />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>

        <button className="header-button logout" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
