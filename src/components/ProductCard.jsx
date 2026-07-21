import "./ProductCard.css";

import {
  FaHeart,
  FaRegHeart,
  FaShoppingCart,
  FaStar,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function ProductCard({
  product,
  cart,
  wishlist,
  onAddToCart,
  onToggleWishlist,
}) {

  const navigate = useNavigate();

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  const isInCart = cart.some(
    (item) => item.id === product.id
  );

  const discount = Math.round(
    ((product.oldPrice - product.price) /
      product.oldPrice) *
      100
  );

  return (

    <div className="product-card">

      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
          onClick={() =>
            navigate(`/product/${product.id}`)
          }
          style={{ cursor: "pointer" }}
        />

        <span className="discount-badge">
          -{discount}%
        </span>

        <button
          className="wishlist-btn"
          onClick={() =>
            onToggleWishlist(product)
          }
        >
          {isWishlisted ? (
            <FaHeart />
          ) : (
            <FaRegHeart />
          )}
        </button>

      </div>

      <div className="product-content">

        <p className="product-brand">
          {product.brand}
        </p>

        <h3>{product.name}</h3>

        <div className="rating">

          <FaStar />

          <span>{product.rating}</span>

          <small>(0 Reviews)</small>

        </div>

        <div className="price-box">

          <h2>
            ₹{product.price.toLocaleString()}
          </h2>

          <span>
            ₹{product.oldPrice.toLocaleString()}
          </span>

        </div>

        <button
          className="cart-btn"
          onClick={() =>
            onAddToCart(product)
          }
        >

          <FaShoppingCart />

          {isInCart
            ? "Added"
            : "Add To Cart"}

        </button>

      </div>

    </div>

  );

}

export default ProductCard;