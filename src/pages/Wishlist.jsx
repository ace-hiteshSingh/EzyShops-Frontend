import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";
import { FaHeart, FaShoppingCart, FaTrash, FaArrowRight } from "react-icons/fa";
import "./Wishlist.css";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id || product.productId);
  };

  return (
    <section className="wishlist-page container">
      <div className="section-header" style={{ marginBottom: "40px" }}>
        <h2>Saved <span className="gradient-text">Wishlist</span></h2>
        <p>Keep track of your favorite devices and add them to your cart anytime.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty glass-card">
          <div className="wishlist-empty-icon">
            <FaHeart />
          </div>
          <h2>Your Wishlist is Empty</h2>
          <p>Explore our catalog to save products you love.</p>
          <Link to="/products" className="primary-btn shop-btn">
            <span>Explore Products</span>
            <FaArrowRight />
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div className="wishlist-card glass-card" key={product.id || product.productId}>
              <div className="wishlist-img-wrap">
                <img src={product.image} alt={product.name} />
              </div>
              <div className="wishlist-body">
                <span className="wishlist-brand">{product.brand || "Tech"}</span>
                <h3>{product.name}</h3>
                <p className="wishlist-price">{formatCurrency(product.price)}</p>

                <div className="wishlist-buttons">
                  <button className="primary-btn" onClick={() => handleMoveToCart(product)}>
                    <FaShoppingCart /> Move To Cart
                  </button>
                  <button className="remove-btn" onClick={() => removeFromWishlist(product.id || product.productId)}>
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;