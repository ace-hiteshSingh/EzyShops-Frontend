import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react"
import { getProductById } from "../services/productService";
import productsData from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import {
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaRegHeart,
  FaShieldAlt,
  FaShippingFast,
  FaUndoAlt,
  FaCheckCircle,
  FaArrowLeft,
  FaBolt,
} from "react-icons/fa";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const data = await getProductById(id);
      if (data && data.product) {
        setProduct(data.product);
      } else {
        const found = productsData.find((p) => p.id === Number(id));
        setProduct(found || productsData[0]);
      }
    } catch (error) {
      console.log("Backend offline, loading product details from catalog");
      const found = productsData.find((p) => p.id === Number(id));
      setProduct(found || productsData[0]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: "100px 0", textAlign: "center" }}>
        <h2>Loading Product Details...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: "100px 0", textAlign: "center" }}>
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/products")} className="primary-btn" style={{ margin: "20px auto" }}>
          Back to Shop
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.some((item) => item.id === product.id || item.productId === product.id);
  const oldPrice = product.oldPrice || Math.round(product.price * 1.15);
  const savings = oldPrice - product.price;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="product-details-page container">
      <button className="back-link" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      <div className="product-details-grid glass-card">
        {/* Left Gallery Frame */}
        <div className="details-image-box">
          <img src={product.image} alt={product.name} className="details-main-img" />
          <button
            className={`details-wishlist-btn ${isWishlisted ? "active" : ""}`}
            onClick={() => toggleWishlist(product)}
            title="Wishlist"
          >
            {isWishlisted ? <FaHeart color="#ef4444" /> : <FaRegHeart />}
          </button>
        </div>

        {/* Right Info Frame */}
        <div className="details-info-box">
          <div className="details-header">
            <span className="brand-pill">{product.brand || "Tech"}</span>
            <span className="stock-pill in-stock">
              <FaCheckCircle /> In Stock ({product.stock || 15} available)
            </span>
          </div>

          <h1 className="details-title">{product.name}</h1>

          <div className="details-rating-row">
            <div className="stars-wrap">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} color={i < Math.floor(product.rating || 4.8) ? "#f59e0b" : "#cbd5e1"} />
              ))}
            </div>
            <span className="rating-num">{product.rating || 4.8}</span>
            <span className="reviews-count">({product.reviews || 128} customer reviews)</span>
          </div>

          {/* Price Block */}
          <div className="details-price-card">
            <div className="price-main">
              <h2>₹{product.price.toLocaleString()}</h2>
              {oldPrice > product.price && (
                <span className="old-price">₹{oldPrice.toLocaleString()}</span>
              )}
            </div>
            {savings > 0 && (
              <div className="savings-badge">
                Save ₹{savings.toLocaleString()} (15% OFF)
              </div>
            )}
          </div>

          <p className="details-description">
            {product.description ||
              "Experience peak performance and modern engineering with this premium device. Built with top-grade materials, advanced power efficiency, and seamless connectivity."}
          </p>

          {/* Quantity and Actions */}
          <div className="details-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>

            <button className="primary-btn add-cart-btn" onClick={handleAdd}>
              <FaShoppingCart /> Add To Cart
            </button>
          </div>

          {/* Key Features Trust Items */}
          <div className="details-features">
            <div className="feature-item">
              <FaShippingFast className="feature-icon" />
              <div>
                <strong>Express Delivery</strong>
                <p>Ships within 24 Hours</p>
              </div>
            </div>

            <div className="feature-item">
              <FaShieldAlt className="feature-icon" />
              <div>
                <strong>1 Year Warranty</strong>
                <p>Official Brand Guarantee</p>
              </div>
            </div>

            <div className="feature-item">
              <FaUndoAlt className="feature-icon" />
              <div>
                <strong>30-Day Return</strong>
                <p>100% Refund Guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;