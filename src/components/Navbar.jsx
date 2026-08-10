import "./Navbar.css";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import {
  FaHeart,
  FaShoppingCart,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaStore,
  FaCompass,
  FaTags,
  FaLayerGroup,
  FaInfoCircle,
  FaEnvelope,
  FaBox,
  FaUserShield,
} from "react-icons/fa";

function Navbar({ cartCount: propCartCount, wishlistCount: propWishlistCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  // Safely consume contexts
  const cartContext = useCart();
  const wishlistContext = useWishlist();

  const totalCartItems = propCartCount !== undefined && propCartCount !== 0 
    ? propCartCount 
    : (cartContext?.totalItems || cartContext?.cart?.length || 0);

  const totalWishlistItems = propWishlistCount !== undefined && propWishlistCount !== 0
    ? propWishlistCount
    : (wishlistContext?.wishlist?.length || 0);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const displayName = user?.fullName || user?.name || "Account";

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <NavLink to="/" className="logo" onClick={closeMenu}>
          <div className="logo-icon-wrap">
            <FaStore className="logo-svg" />
          </div>
          <div className="logo-text">
            <h2>Ezy<span>Shops</span></h2>
            <p>Next-Gen Tech Store</p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaCompass className="nav-icon" /> Home
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaTags className="nav-icon" /> Products
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaLayerGroup className="nav-icon" /> Categories
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaInfoCircle className="nav-icon" /> About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            <FaEnvelope className="nav-icon" /> Contact
          </NavLink>
          {user && (
            <NavLink to="/orders" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              <FaBox className="nav-icon" /> Orders
            </NavLink>
          )}
          {user?.role === "ADMIN" && (
            <NavLink to="/admin" className="nav-link admin-pill">
              <FaUserShield className="nav-icon" /> Admin
            </NavLink>
          )}
        </nav>

        {/* Action Controls */}
        <div className="right-section">
          {/* Wishlist */}
          <NavLink to="/wishlist" className="icon-button" title="Wishlist">
            <FaHeart />
            {totalWishlistItems > 0 && (
              <span className="badge wishlist-badge">{totalWishlistItems}</span>
            )}
          </NavLink>

          {/* Cart */}
          <NavLink to="/cart" className="icon-button cart-btn-icon" title="Shopping Cart">
            <FaShoppingCart />
            {totalCartItems > 0 && (
              <span className="badge cart-badge">{totalCartItems}</span>
            )}
          </NavLink>

          {/* Auth Button */}
          {user ? (
            <NavLink to="/profile" className="profile-button">
              <div className="avatar-mini">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <span className="user-name">{displayName}</span>
            </NavLink>
          ) : (
            <NavLink to="/login" className="login-button">
              Sign In
            </NavLink>
          )}

          {/* Mobile Toggle */}
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {menuOpen && (
        <div className="mobile-menu">
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
          <NavLink to="/categories" onClick={closeMenu}>Categories</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact Us</NavLink>
          {user && <NavLink to="/orders" onClick={closeMenu}>My Orders</NavLink>}
          {user?.role === "ADMIN" && (
            <NavLink to="/admin" onClick={closeMenu} className="mobile-admin-link">
              Admin Portal
            </NavLink>
          )}
          {!user ? (
            <NavLink to="/login" onClick={closeMenu} className="mobile-login-btn">
              Sign In / Register
            </NavLink>
          ) : (
            <NavLink to="/profile" onClick={closeMenu} className="mobile-login-btn">
              My Profile ({displayName})
            </NavLink>
          )}
        </div>
      )}
    </header>
  );
}

export default Navbar;