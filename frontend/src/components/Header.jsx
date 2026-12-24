import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthProvider";
import { useCart } from "../contexts/CartProvider";
function Header() {
  const { isAuth, handleLogOut } = useAuth();
  const { cartItems } = useCart();

  console.log(cartItems);
  return (
    <header className="header">
      <h1 className="logo">
        <Link to="/">Ecommerce</Link>
      </h1>

      <nav className="nav-bar">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>
            {isAuth ? (
              <button className="logout-btn" onClick={handleLogOut}>
                Logout
              </button>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </li>
          <li>
            <Link
              to="/cart"
              className="cart-icon"
              aria-label="Shopping cart"
              id="cartLength"
            >
              <i className="fa-solid fa-cart-shopping"></i>
              <p>{cartItems.length}</p>
            </Link>
          </li>
          <li>
            <Link to="/profile">
              <i class="fa-solid fa-user"></i>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
