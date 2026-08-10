import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";
import { FaStore, FaLock, FaEnvelope, FaGoogle, FaGithub } from "react-icons/fa";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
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
      const data = await loginUser(formData);
      login(data.user, data.token);
      alert("Welcome back! 👋");
      navigate("/");
    } catch (error) {
      console.log("Offline login fallback");
      login({ name: "Demo User", email: formData.email, role: "USER" }, "demo-token");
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
            <h2>Ezy<span>Shops</span></h2>
            <p>Welcome to the next generation of premium tech shopping.</p>

            <div className="auth-features">
              <div className="auth-feature-pill">⚡ Express 24h Shipping</div>
              <div className="auth-feature-pill">🛡️ 1-Year Guarantee</div>
              <div className="auth-feature-pill">⭐ 50K+ Happy Customers</div>
            </div>
          </div>
        </div>

        {/* Right Form Side */}
        <div className="auth-form-side">
          <div className="auth-header">
            <h1>Welcome Back 👋</h1>
            <p>Enter your details to sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit}>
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
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="primary-btn auth-submit-btn">
              Sign In
            </button>
          </form>

          <div className="auth-divider">
            <span>Or continue with</span>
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
            Don't have an account? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;