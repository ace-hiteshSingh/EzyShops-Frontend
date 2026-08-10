import "./About.css";
import { FaShieldAlt, FaRocket, FaHeadset, FaAward } from "react-icons/fa";

function About() {
  return (
    <section className="about container" style={{ padding: "60px 20px" }}>
      <div className="about-container">
        <div className="about-left">
          <span className="about-tag">
            About EzyShops
          </span>

          <h1>
            The Future Of <span className="gradient-text">Next-Gen Shopping</span>
          </h1>

          <p>
            EzyShops is an advanced e-commerce ecosystem created to deliver high-performance tech gadgets, flagship smartphones, laptops, and audio devices with an extraordinary shopping experience.
          </p>

          <p>
            We focus on 100% authentic brand-certified products, instant payment processing, 24-hour dispatch, and round-the-clock dedicated customer care.
          </p>

          <div className="about-stats">
            <div>
              <h2>50K+</h2>
              <p>Happy Shoppers</p>
            </div>

            <div>
              <h2>1,000+</h2>
              <p>Verified Gadgets</p>
            </div>

            <div>
              <h2>99.4%</h2>
              <p>Customer Satisfaction</p>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="about-img-frame glass-card" style={{
            borderRadius: "28px",
            overflow: "hidden",
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.15)",
            border: "1px solid rgba(255, 255, 255, 0.4)"
          }}>
            <img
              src="/about-banner.png"
              alt="EzyShops High-Tech Showroom"
              style={{
                width: "100%",
                height: "100%",
                maxHeight: "480px",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.5s ease"
              }}
            />
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div style={{
        marginTop: "80px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "24px"
      }}>
        <div className="glass-card" style={{ padding: "30px", background: "white", borderRadius: "20px", border: "1px solid #e2e8f0" }}>
          <FaRocket style={{ fontSize: "32px", color: "#6366f1", marginBottom: "16px" }} />
          <h3 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "8px" }}>24-Hour Dispatch</h3>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.6" }}>Express shipping across 15,000+ pincodes in India with live tracking.</p>
        </div>

        <div className="glass-card" style={{ padding: "30px", background: "white", borderRadius: "20px", border: "1px solid #e2e8f0" }}>
          <FaShieldAlt style={{ fontSize: "32px", color: "#8b5cf6", marginBottom: "16px" }} />
          <h3 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "8px" }}>Official Warranty</h3>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.6" }}>Every product comes with 100% genuine manufacturer brand warranty.</p>
        </div>

        <div className="glass-card" style={{ padding: "30px", background: "white", borderRadius: "20px", border: "1px solid #e2e8f0" }}>
          <FaHeadset style={{ fontSize: "32px", color: "#ec4899", marginBottom: "16px" }} />
          <h3 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "8px" }}>24/7 Support</h3>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.6" }}>Direct WhatsApp and phone assistance for order inquiries.</p>
        </div>

        <div className="glass-card" style={{ padding: "30px", background: "white", borderRadius: "20px", border: "1px solid #e2e8f0" }}>
          <FaAward style={{ fontSize: "32px", color: "#10b981", marginBottom: "16px" }} />
          <h3 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "8px" }}>Best Price Guarantee</h3>
          <p style={{ color: "#64748b", fontSize: "14px", lineHeight: "1.6" }}>Unbeatable pricing, exclusive flash deals, and seasonal discounts.</p>
        </div>
      </div>
    </section>
  );
}

export default About;