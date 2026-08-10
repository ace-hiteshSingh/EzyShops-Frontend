import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import SearchBar from "../components/SearchBar";
import ProductGrid from "../components/ProductGrid";

import { getAllProducts } from "../services/productService";
import productsData from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { FaClock, FaTag, FaStar, FaQuoteLeft, FaFire } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  const { cart, addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getAllProducts();
      if (data && data.products && data.products.length > 0) {
        setProducts(data.products);
      } else {
        setProducts(productsData);
      }
    } catch (error) {
      console.log("Backend offline, using fallback products data");
      setProducts(productsData);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleWishlist = (product) => {
    toggleWishlist(product);
  };

  let filteredProducts = [...products];

  if (search) {
    filteredProducts = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand?.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sortBy === "priceLow") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }
  if (sortBy === "priceHigh") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }
  if (sortBy === "rating") {
    filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }
  if (sortBy === "latest") {
    filteredProducts.sort((a, b) => b.id - a.id);
  }

  return (
    <div className="home-page">
      <Hero />
      
      <Categories />

      {/* Promotional Flash Sale Banner */}
      <section className="container">
        <div className="promo-banner glass-card" style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
          color: "white",
          padding: "50px 40px",
          borderRadius: "32px",
          margin: "40px auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "30px",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(15, 23, 42, 0.2)"
        }}>
          <div style={{ maxWidth: "600px", zIndex: 1 }}>
            <span style={{
              background: "rgba(239, 68, 68, 0.2)",
              color: "#ef4444",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              padding: "6px 16px",
              borderRadius: "30px",
              fontSize: "13px",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              marginBottom: "16px"
            }}>
              <FaFire /> LIMITED TIME OFFER
            </span>
            <h2 style={{ fontSize: "38px", fontWeight: 800, marginBottom: "14px", color: "white" }}>
              Mega Tech Week — Up To 45% OFF
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "16px", lineHeight: "1.7", marginBottom: "24px" }}>
              Upgrade your setup with premium MacBook M4s, Sony noise-canceling headphones, and flagship smartphones before stocks run out.
            </p>
            <button onClick={() => navigate("/products")} style={{
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%)",
              color: "white",
              padding: "14px 32px",
              borderRadius: "30px",
              fontWeight: 800,
              fontSize: "15px",
              boxShadow: "0 10px 30px rgba(99, 102, 241, 0.4)"
            }}>
              Claim Deal Now
            </button>
          </div>

          <div style={{
            display: "flex",
            gap: "16px",
            background: "rgba(255, 255, 255, 0.05)",
            padding: "20px 30px",
            borderRadius: "24px",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            zIndex: 1
          }}>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "32px", fontWeight: 800, color: "#6366f1", display: "block" }}>08</span>
              <small style={{ color: "#94a3b8", textTransform: "uppercase", fontSize: "11px", fontWeight: 700 }}>Hours</small>
            </div>
            <span style={{ fontSize: "28px", fontWeight: 800, color: "#64748b" }}>:</span>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "32px", fontWeight: 800, color: "#8b5cf6", display: "block" }}>42</span>
              <small style={{ color: "#94a3b8", textTransform: "uppercase", fontSize: "11px", fontWeight: 700 }}>Mins</small>
            </div>
            <span style={{ fontSize: "28px", fontWeight: 800, color: "#64748b" }}>:</span>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "32px", fontWeight: 800, color: "#d946ef", display: "block" }}>19</span>
              <small style={{ color: "#94a3b8", textTransform: "uppercase", fontSize: "11px", fontWeight: 700 }}>Secs</small>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Products Grid */}
      <div className="container">
        <SearchBar
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <ProductGrid
          products={filteredProducts}
          cart={cart}
          wishlist={wishlist}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleWishlist}
        />
      </div>

      {/* Customer Reviews & Testimonials */}
      <section className="container" style={{ margin: "80px auto" }}>
        <div className="section-header">
          <h2>Loved By <span className="gradient-text">50,000+ Customers</span></h2>
          <p>Read genuine reviews from verified shoppers across India.</p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px"
        }}>
          {[
            {
              name: "Aarav Sharma",
              role: "Tech Enthusiast",
              review: "Ordered the MacBook Pro M4 and got it delivered within 24 hours in pristine condition! Exceptional packaging and genuine product.",
              rating: 5,
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200"
            },
            {
              name: "Priya Patel",
              role: "Verified Buyer",
              review: "The customer service team answered all my questions instantly. My Sony headphones sound incredible!",
              rating: 5,
              avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200"
            },
            {
              name: "Rohan Verma",
              role: "Gadget Reviewer",
              review: "EzyShops has become my go-to store for tech. Seamless checkout, unbeatable prices, and genuine warranty.",
              rating: 5,
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200"
            }
          ].map((item, index) => (
            <div key={index} className="glass-card" style={{
              padding: "30px",
              background: "white",
              borderRadius: "24px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)"
            }}>
              <div style={{ display: "flex", color: "#f59e0b", gap: "4px", marginBottom: "16px" }}>
                {[...Array(item.rating)].map((_, i) => <FaStar key={i} />)}
              </div>
              <p style={{ color: "#334155", fontSize: "15px", lineHeight: "1.7", marginBottom: "20px" }}>
                "{item.review}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <img src={item.avatar} alt={item.name} style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <h4 style={{ fontSize: "16px", color: "#0f172a", fontWeight: 800, margin: 0 }}>{item.name}</h4>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;