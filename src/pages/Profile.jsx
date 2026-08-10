import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaEdit, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const displayName = user?.fullName || user?.name || "Hitesh Singh";
  const displayEmail = user?.email || "hitesh@example.com";
  const displayPhone = user?.phone || "+91 9111726286";

  return (
    <section className="profile-page container">
      <div className="profile-header glass-card">
        <div className="profile-avatar-wrap">
          <div className="profile-avatar-large">
            {displayName.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="profile-info">
          <h1>{displayName}</h1>
          <p className="profile-email"><FaEnvelope /> {displayEmail}</p>

          <div className="profile-header-actions">
            <button
              className="primary-btn edit-btn"
              onClick={() => navigate("/profile/edit")}
            >
              <FaEdit /> Edit Profile
            </button>
            <button className="secondary-btn logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-box glass-card">
          <h2>12</h2>
          <p>Completed Orders</p>
        </div>

        <div className="stat-box glass-card">
          <h2>{wishlist?.length || 0}</h2>
          <p>Wishlist Items</p>
        </div>

        <div className="stat-box glass-card">
          <h2>{cart?.length || 0}</h2>
          <p>Cart Items</p>
        </div>
      </div>

      <div className="profile-details glass-card">
        <h3>Personal Information</h3>

        <div className="detail-row">
          <span><FaUserCircle /> Full Name</span>
          <strong>{displayName}</strong>
        </div>

        <div className="detail-row">
          <span><FaEnvelope /> Email Address</span>
          <strong>{displayEmail}</strong>
        </div>

        <div className="detail-row">
          <span><FaPhone /> Phone Number</span>
          <strong>{displayPhone}</strong>
        </div>

        <div className="detail-row">
          <span><FaMapMarkerAlt /> Delivery Address</span>
          <strong>Raipur, Chhattisgarh, India</strong>
        </div>

        <div className="detail-row">
          <span><FaCalendarAlt /> Member Since</span>
          <strong>June 2026</strong>
        </div>
      </div>
    </section>
  );
}

export default Profile;