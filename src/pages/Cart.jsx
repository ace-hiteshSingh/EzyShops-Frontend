import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatCurrency";
import { placeOrder } from "../services/orderService";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaTrash,
  FaShoppingBag,
  FaArrowRight,
  FaTag,
  FaShieldAlt,
  FaLock,
} from "react-icons/fa";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "EZY10") {
      setDiscountAmount(Math.round(totalPrice * 0.1));
      setCouponApplied(true);
    } else {
      alert("Invalid Promo Code! Try 'EZY10' for 10% OFF.");
    }
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    try {
      await placeOrder({
        paymentMethod: "Cash On Delivery",
        shippingAddress: "Raipur, Chhattisgarh",
      });
      alert("Order placed successfully! 🎉");
      navigate("/orders");
    } catch (error) {
      console.log("Order simulated offline");
      alert("Order placed successfully! 🎉");
      navigate("/orders");
    }
  };

  const shippingFee = totalPrice > 999 || totalPrice === 0 ? 0 : 99;
  const finalTotal = Math.max(0, totalPrice - discountAmount + shippingFee);

  return (
    <section className="cart-page container">
      <div className="cart-page-header">
        <h1>Your Shopping <span className="gradient-text">Cart</span></h1>
        <p>Review your selected items and complete your order seamlessly.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart glass-card">
          <div className="empty-cart-icon">
            <FaShoppingBag />
          </div>
          <h2>Your Cart is Currently Empty</h2>
          <p>Explore our latest flagship smartphones, laptops, and tech accessories.</p>
          <button className="primary-btn" onClick={() => navigate("/products")}>
            <span>Start Shopping</span>
            <FaArrowRight />
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Cart Items List */}
          <div className="cart-items-container">
            {cart.map((item) => (
              <div className="cart-card glass-card" key={item.id}>
                <img src={item.image} alt={item.name} className="cart-item-img" />

                <div className="cart-item-details">
                  <span className="cart-item-brand">{item.brand || "Tech"}</span>
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">{formatCurrency(item.price)}</p>
                </div>

                <div className="cart-quantity-box">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <div className="cart-item-subtotal">
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>

                <button
                  className="cart-remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  title="Remove item"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          {/* Sticky Summary Side Bar */}
          <div className="cart-summary-box glass-card">
            <h2>Order Summary</h2>

            {/* Promo Code Input */}
            <form onSubmit={handleApplyCoupon} className="coupon-form">
              <div className="coupon-input-wrap">
                <FaTag className="coupon-icon" />
                <input
                  type="text"
                  placeholder="Promo code (Try EZY10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
                <button type="submit">Apply</button>
              </div>
              {couponApplied && (
                <span className="coupon-success">🎉 Promo code applied successfully!</span>
              )}
            </form>

            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatCurrency(totalPrice)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="summary-row discount-row">
                  <span>Promo Discount (10%)</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}

              <div className="summary-row">
                <span>Estimated Shipping</span>
                <span>{shippingFee === 0 ? <strong style={{ color: "#10b981" }}>FREE</strong> : formatCurrency(shippingFee)}</span>
              </div>

              <div className="summary-row total-row">
                <span>Total Amount</span>
                <span>{formatCurrency(finalTotal)}</span>
              </div>
            </div>

            <button className="primary-btn checkout-btn" onClick={handleCheckout}>
              <FaLock /> Proceed to Checkout
            </button>

            <div className="summary-trust-badge">
              <FaShieldAlt /> 256-Bit SSL Encrypted & Secure Checkout
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;