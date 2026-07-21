import "./Navbar.css";

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar({

  cartCount = 0,
  wishlistCount = 0,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user } = useAuth();
  console.log(user);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      <div className="navbar-container">

        {/* Logo */}

        <NavLink
          to="/"
          className="logo"
        >
          <span className="logo-icon">🛒</span>

          <div className="logo-text">

            <h2>EzyShops</h2>

            <p>Premium Tech Store</p>

          </div>

        </NavLink>

        {/* Desktop Navigation */}

       <nav className="desktop-nav">

  <NavLink to="/">Home</NavLink>

  <NavLink to="/products">Products</NavLink>

  <NavLink to="/categories">Categories</NavLink>

  <NavLink to="/about">About</NavLink>

  <NavLink to="/contact">Contact</NavLink>

  <NavLink to="/orders">Orders</NavLink>

  {user?.role === "ADMIN" && (

    <NavLink to="/admin">

      Admin

    </NavLink>

  )}

</nav>

        {/* Right Side */}

        <div className="right-section">

          {/* Wishlist */}

          <NavLink
            to="/wishlist"
            className="icon-button"
          >
            <FaHeart />

            <span className="badge">
              {wishlistCount}
            </span>

          </NavLink>

          {/* Cart */}

          <NavLink
            to="/cart"
            className="icon-button"
          >
            <FaShoppingCart />

            <span className="badge">
              {cartCount}
            </span>

          </NavLink>

          {/* Login / Profile */}

          {user ? (

            <NavLink
              to="/profile"
              className="profile-button"
            >
              <FaUserCircle />

              {user.name}
            </NavLink>

          ) : (

            <NavLink
              to="/login"
              className="login-button"
            >
              Login
            </NavLink>

          )}

          {/* Mobile */}

          <button
            className="menu-button"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            {menuOpen ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="mobile-menu">

          <NavLink
            to="/"
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            onClick={closeMenu}
          >
            Products
          </NavLink>

          <NavLink
            to="/categories"
            onClick={closeMenu}
          >
            Categories
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeMenu}
          >
            Contact
          </NavLink>

          <NavLink
  to="/orders"
  onClick={closeMenu}
>

  {user?.role === "ADMIN" && (

  <NavLink
    to="/admin"
    onClick={closeMenu}
  >

    Admin

  </NavLink>

)}
  Orders
</NavLink>

          {!user && (

            <NavLink
              to="/login"
              onClick={closeMenu}
            >
              Login
            </NavLink>

          )}

        </div>

      )}

    </header>
  );
}

export default Navbar;