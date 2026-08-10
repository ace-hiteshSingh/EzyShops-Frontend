import "./ProductCard.css";
import {
  FaHeart,
  FaRegHeart,
  FaShoppingCart,
  FaStar,
  FaCheck,
  FaEye,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function ProductCard({
  product,
  cart = [],
  wishlist = [],
  onAddToCart,
  onToggleWishlist,
}) {
  const navigate = useNavigate();

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id || item.productId === product.id
  );

  const isInCart = cart.some(
    (item) => item.id === product.id || item.productId === product.id
  );

  const oldPrice = product.oldPrice || Math.round(product.price * 1.15);
  const discount = Math.round(((oldPrice - product.price) / oldPrice) * 100);

  return (
    <div className="product-card glass-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => navigate(`/product/${product.id}`)}
          loading="lazy"
        />

        {discount > 0 && (
          <span className="discount-badge">
            -{discount}% OFF
          </span>
        )}

        <button
          className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={() => onToggleWishlist(product)}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-label="Wishlist"
        >
          {isWishlisted ? <FaHeart className="heart-active" /> : <FaRegHeart />}
        </button>

        <div className="quick-view-overlay" onClick={() => navigate(`/product/${product.id}`)}>
          <span><FaEye /> Quick View</span>
        </div>
      </div>

      <div className="product-content">
        <div className="brand-rating-row">
          <span className="product-brand">{product.brand || "Tech"}</span>
          <div className="rating">
            <FaStar className="star-icon" />
            <span>{product.rating || 4.8}</span>
            <small>({product.reviews || 42})</small>
          </div>
        </div>

        <h3 className="product-title" onClick={() => navigate(`/product/${product.id}`)}>
          {product.name}
        </h3>

        <div className="price-box">
          <h2 className="current-price">
            ₹{product.price.toLocaleString()}
          </h2>
          {oldPrice > product.price && (
            <span className="old-price">
              ₹{oldPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          className={`cart-btn ${isInCart ? "added" : ""}`}
          onClick={() => onAddToCart(product)}
        >
          {isInCart ? (
            <>
              <FaCheck /> Added to Cart
            </>
          ) : (
            <>
              <FaShoppingCart /> Add To Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;