import "./Hero.css";
import heroData from "../data/heroData";
import { motion } from "framer-motion";
import { FaArrowRight, FaMagic, FaBolt, FaStar, FaShieldAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero-wrapper">
      {/* Background Ambient Orbs */}
      <div className="hero-orb orb-1 pulse-glow"></div>
      <div className="hero-orb orb-2 pulse-glow"></div>

      <div className="hero-container">
        {/* Left Side */}
        <div className="hero-left">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <FaMagic className="badge-sparkle" />
            <span>{heroData.badge || "🚀 Premium Next-Gen Store"}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Discover The Future Of <span className="gradient-text">{heroData.highlight || "Technology"}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {heroData.description}
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button className="primary-btn" onClick={() => navigate("/products")}>
              <span>{heroData.primaryButton || "Shop Collection"}</span>
              <FaArrowRight className="btn-arrow" />
            </button>

            <button className="secondary-btn" onClick={() => navigate("/categories")}>
              <span>{heroData.secondaryButton || "Explore Categories"}</span>
            </button>
          </motion.div>

          <div className="hero-stats">
            {heroData.stats.map((item) => (
              <div className="stat-card glass-card" key={item.id}>
                <h2>{item.title}</h2>
                <p>{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="image-frame-container floating">
            <img
              src={heroData.image || "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200"}
              alt="EzyShops Tech Showcase"
              className="hero-main-img"
            />
            <div className="img-glow-overlay"></div>

            {/* Floating Deal Badge 1 */}
            <div className="floating-badge badge-top-left">
              <div className="badge-icon-wrap">
                <FaBolt />
              </div>
              <div>
                <span className="badge-title">Flash Sale</span>
                <span className="badge-subtitle">Up to 40% OFF</span>
              </div>
            </div>

            {/* Floating Deal Badge 2 */}
            <div className="floating-badge badge-bottom-right">
              <div className="badge-icon-wrap star-wrap">
                <FaStar />
              </div>
              <div>
                <span className="badge-title">4.9 / 5 Rating</span>
                <span className="badge-subtitle">50K+ Verified Reviews</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;