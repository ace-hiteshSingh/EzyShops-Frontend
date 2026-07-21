import { useState } from "react";

import "./Profile.css";

function Profile() {

  const [user] = useState({

    name: "Hitesh Singh",

    email: "hitesh@example.com",

    phone: "+91 9876543210",

    address: "Raipur, Chhattisgarh",

    joined: "June 2026",

    orders: 12,

    wishlist: 8,

    cart: 3,

  });

  return (

    <section className="profile-page">

      <div className="profile-container">

        <div className="profile-header">

          <div className="profile-image">

            <img
              src="https://ui-avatars.com/api/?name=Hitesh+Singh&background=6366F1&color=fff&size=250"
              alt="Profile"
            />

          </div>

          <div className="profile-info">

            <h1>

              {user.name}

            </h1>

            <p>

              {user.email}

            </p>

            <button>

              Edit Profile

            </button>

          </div>

        </div>

        <div className="profile-stats">

          <div>

            <h2>

              {user.orders}

            </h2>

            <p>

              Orders

            </p>

          </div>

          <div>

            <h2>

              {user.wishlist}

            </h2>

            <p>

              Wishlist

            </p>

          </div>

          <div>

            <h2>

              {user.cart}

            </h2>

            <p>

              Cart Items

            </p>

          </div>

        </div>

        <div className="profile-details">

          <div className="detail-card">

            <h3>

              Personal Information

            </h3>

            <div className="detail-row">

              <span>

                Full Name

              </span>

              <strong>

                {user.name}

              </strong>

            </div>

            <div className="detail-row">

              <span>

                Email

              </span>

              <strong>

                {user.email}

              </strong>

            </div>

            <div className="detail-row">

              <span>

                Phone

              </span>

              <strong>

                {user.phone}

              </strong>

            </div>

            <div className="detail-row">

              <span>

                Address

              </span>

              <strong>

                {user.address}

              </strong>

            </div>

            <div className="detail-row">

              <span>

                Joined

              </span>

              <strong>

                {user.joined}

              </strong>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Profile;