import "./Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">

          <h2>🛒 EzyShops</h2>

          <p>
            Your one-stop destination for premium tech products,
            gadgets, accessories and the latest innovations.
          </p>

          <div className="social-icons">

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

          </div>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="/">Home</a>

          <a href="/products">Products</a>

          <a href="/categories">Categories</a>

          <a href="/wishlist">Wishlist</a>

          <a href="/orders">Orders</a>

        </div>

        <div className="footer-links">

          <h3>Support</h3>

          <a href="#">Help Center</a>

          <a href="#">Privacy Policy</a>

          <a href="#">Terms & Conditions</a>

          <a href="#">Refund Policy</a>

          <a href="#">Contact Us</a>

        </div>

        <div className="newsletter">

          <h3>Newsletter</h3>

          <p>
            Subscribe for latest offers and product launches.
          </p>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>

            Subscribe

          </button>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 EzyShops. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;