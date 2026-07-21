import { Link } from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

import { formatCurrency } from "../utils/formatCurrency";

import "./Wishlist.css";

function Wishlist() {

  const {

    wishlist,

    toggleWishlist,

  } = useWishlist();

  const {

    addToCart,

  } = useCart();

  if (wishlist.length === 0) {

    return (

      <section className="wishlist-page">

        <div className="wishlist-empty">

          <h1>❤️ Wishlist</h1>

          <p>

            Your wishlist is empty.

          </p>

          <Link

            to="/products"

            className="shop-btn"

          >

            Continue Shopping

          </Link>

        </div>

      </section>

    );

  }

  return (

    <section className="wishlist-page">

      <div className="wishlist-container">

        <h1>

          My Wishlist

        </h1>

        <div className="wishlist-grid">

          {

            wishlist.map((product) => (

              <div

                className="wishlist-card"

                key={product.id}

              >

                <img

                  src={product.image}

                  alt={product.name}

                />

                <h3>

                  {product.name}

                </h3>

                <p>

                  {formatCurrency(product.price)}

                </p>

                <div className="wishlist-buttons">

                  <button

                    onClick={() =>

                      addToCart(product)

                    }

                  >

                    Add To Cart

                  </button>

                  <button

                    className="remove"

                    onClick={() =>

                      toggleWishlist(product)

                    }

                  >

                    Remove

                  </button>

                </div>

              </div>

            ))

          }

        </div>

      </div>

    </section>

  );

}

export default Wishlist;