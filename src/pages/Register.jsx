import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { FaStore, FaLock, FaEnvelope, FaUser, FaGoogle, FaGithub } from "react-icons/fa";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const data = await registerUser(formData);
      login(data.user, data.token);
      alert("Account registered successfully! 🎉");
      navigate("/");
    } catch (error) {
      console.log("Offline registration fallback");
      login({ name: formData.name, email: formData.email, role: "USER" }, "demo-token");
      navigate("/");
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-split-container glass-card">
        {/* Left Branding Side */}
        <div className="auth-brand-side">
          <div className="auth-brand-content">
            <div className="auth-logo-badge">
              <FaStore />
            </div>
            <h2>Join <span>EzyShops</span></h2>
            <p>Create your account today and gain access to exclusive deals, fast checkout, and order tracking.</p>

            <div className="auth-features">
              <div className="auth-feature-pill">🎁 10% Discount on First Order</div>
              <div className="auth-feature-pill">📦 Real-time Order Tracking</div>
              <div className="auth-feature-pill">❤️ Saved Wishlist & Express Checkout</div>
            </div>
          </div>
        </div>

        {/* Right Form Side */}
        <div className="auth-form-side">
          <div className="auth-header">
            <h1>Create Account ✨</h1>
            <p>Fill in your details to get started with EzyShops</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <FaUser className="auth-input-icon" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-input-group">
              <FaEnvelope className="auth-input-icon" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-input-group">
              <FaLock className="auth-input-icon" />
              <input
                type="password"
                name="password"
                placeholder="Choose Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-btn auth-submit-btn">
              Create Account
            </button>
          </form>

          <div className="auth-divider">
            <span>Or sign up with</span>
          </div>

          <div className="social-login-grid">
            <button className="social-login-btn" type="button">
              <FaGoogle color="#ea4335" /> Google
            </button>
            <button className="social-login-btn" type="button">
              <FaGithub color="#181717" /> GitHub
            </button>
          </div>

          <p className="bottom-text">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;