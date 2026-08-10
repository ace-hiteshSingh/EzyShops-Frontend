import "./Footer.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaTwitter,
  FaShippingFast,
  FaShieldAlt,
  FaUndoAlt,
  FaHeadset,
  FaPaperPlane,
  FaStore,
} from "react-icons/fa";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="footer">
      {/* Trust Highlights Section */}
      <div className="trust-highlights">
        <div className="trust-container">
          <div className="trust-card">
            <div className="trust-icon-box">
              <FaShippingFast />
            </div>
            <div>
              <h4>Free Express Shipping</h4>
              <p>On all orders above ₹999</p>
            </div>
          </div>

          <div className="trust-card">
            <div className="trust-icon-box">
              <FaShieldAlt />
            </div>
            <div>
              <h4>1-Year Official Warranty</h4>
              <p>Guaranteed authentic products</p>
            </div>
          </div>

          <div className="trust-card">
            <div className="trust-icon-box">
              <FaUndoAlt />
            </div>
            <div>
              <h4>30 Days Replacement</h4>
              <p>Hassle-free return policy</p>
            </div>
          </div>

          <div className="trust-card">
            <div className="trust-icon-box">
              <FaHeadset />
            </div>
            <div>
              <h4>24/7 Expert Support</h4>
              <p>Dedicated customer care</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-container">
        {/* About Section */}
        <div className="footer-about">
          <div className="footer-logo">
            <div className="footer-logo-icon">
              <FaStore />
            </div>
            <h2>Ezy<span>Shops</span></h2>
          </div>
          <p>
            Your ultimate destination for next-gen technology, flagship smartphones, high-performance laptops, and premium audio gear.
          </p>
          <div className="social-icons">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href="#" aria-label="GitHub"><FaGithub /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Navigation</h3>
          <Link to="/">Home Page</Link>
          <Link to="/products">Browse All Products</Link>
          <Link to="/categories">Product Categories</Link>
          <Link to="/wishlist">My Saved Wishlist</Link>
          <Link to="/orders">Order History</Link>
        </div>

        {/* Support Links */}
        <div className="footer-links">
          <h3>Customer Support</h3>
          <Link to="/about">About EzyShops</Link>
          <Link to="/contact">Contact Support</Link>
          <a href="#">Shipping & Delivery</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

        {/* Newsletter Signup */}
        <div className="newsletter">
          <h3>Stay In The Loop</h3>
          <p>
            Subscribe to unlock exclusive discounts, early sale access, and new product drops.
          </p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <div className="input-group">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                <FaPaperPlane />
              </button>
            </div>
            {subscribed && (
              <span className="subscribe-success">🎉 Thank you for subscribing!</span>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2026 EzyShops. All Rights Reserved. Built for high performance.</p>
        <div className="payment-badges">
          <span>VISA</span>
          <span>MasterCard</span>
          <span>Apple Pay</span>
          <span>UPI</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;